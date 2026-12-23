import time

from app.repositories import booking_rep, payment_rep
from app.integrations import mpesa_integ
from app.services import booking_service
from app.utils.error_handlers import AppError

# Safaricom's sandbox allows only about 30 calls a minute, so we ask it about
# a payment at most once every 10 seconds, however often the page checks.
QUERY_INTERVAL_SECONDS = 10
_last_query = {}


def start_payment(user_id, data):
    # Release vehicles held by unpaid bookings that have run out of time.
    booking_rep.expire_stale_pending()

    booking = booking_rep.get_by_id(data["booking_id"])
    if not booking or booking.user_id != user_id:
        raise AppError("Booking not found", 404)
    if booking.status == "cancelled":
        raise AppError("This booking expired. Please make a new booking.", 409)
    if booking.status != "pending":
        raise AppError("This booking is not waiting for payment", 409)
    if payment_rep.has_successful_payment(booking.id):
        raise AppError("This booking is already paid", 409)

    # The amount comes from the booking, never from the client.
    payment = payment_rep.create(
        {
            "booking_id": booking.id,
            "phone": mpesa_integ.format_phone(data["phone"]),
            "amount": booking.total,
            "status": "pending",
        }
    )

    try:
        ids = mpesa_integ.stk_push(data["phone"], booking.total, booking.reference)
    except AppError:
        payment_rep.mark_failed(payment, "Could not send the payment prompt")
        raise

    return payment_rep.save_request_ids(
        payment, ids["merchant_request_id"], ids["checkout_request_id"]
    )


def handle_callback(payload):
    """Called when Safaricom reports the result of a payment."""
    try:
        callback = payload["Body"]["stkCallback"]
        checkout_id = callback["CheckoutRequestID"]
        result_code = callback["ResultCode"]
    except (KeyError, TypeError):
        return  # not a valid callback, ignore it

    payment = payment_rep.get_by_checkout_request_id(checkout_id)

    # Unknown payment, or one we already processed: ignore it.
    # Safaricom can send the same callback more than once.
    if not payment or payment.status != "pending":
        return

    if result_code == 0:
        items = callback.get("CallbackMetadata", {}).get("Item", [])
        receipt = next(
            (i.get("Value") for i in items if i.get("Name") == "MpesaReceiptNumber"),
            None,
        )
        payment_rep.mark_success(payment, receipt)
        booking_rep.update_status(payment.booking, "paid")
    else:
        payment_rep.mark_failed(payment, callback.get("ResultDesc", "Payment failed"))


def _sync_with_mpesa(payment):
    """If the callback never arrived, ask Safaricom for the result directly."""
    if payment.status != "pending" or not payment.checkout_request_id:
        return payment

    # Don't ask Safaricom too often.
    now = time.monotonic()
    if now - _last_query.get(payment.id, 0) < QUERY_INTERVAL_SECONDS:
        return payment
    _last_query[payment.id] = now

    result = mpesa_integ.stk_query(payment.checkout_request_id)
    if result is None:
        return payment  # still processing, or the query failed. Try again later.

    if result["code"] == 0:
        payment_rep.mark_success(payment, None)  # the query doesn't return a receipt
        booking_rep.update_status(payment.booking, "paid")
    else:
        payment_rep.mark_failed(payment, result["description"])
    return payment


def get_payment_status(booking_id, user_id, role):
    # This also checks that the booking belongs to the user.
    booking_service.get_booking(booking_id, user_id, role)

    payment = payment_rep.get_latest_for_booking(booking_id)
    if not payment:
        raise AppError("No payment found for this booking", 404)
    return _sync_with_mpesa(payment)