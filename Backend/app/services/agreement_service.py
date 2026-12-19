from app.repositories import agreement_rep, booking_rep
from app.services import booking_service
from app.utils.error_handlers import AppError

TERMS_VERSION = "v1"


def sign_agreement(user_id, data, ip_address):
    booking = booking_rep.get_by_id(data["booking_id"])

    # Only the owner can sign. Anyone else gets "not found".
    if not booking or booking.user_id != user_id:
        raise AppError("Booking not found", 404)

    if agreement_rep.get_by_booking(booking.id):
        raise AppError("This agreement is already signed", 409)

    # The flow is: book, pay, then sign.
    if booking.status != "paid":
        raise AppError("Please complete payment before signing the agreement", 409)

    agreement = agreement_rep.create(
        {
            "booking_id": booking.id,
            "signature": data["signature"].strip(),
            "terms_version": TERMS_VERSION,
            "ip_address": ip_address,
        }
    )
    booking_rep.update_status(booking, "signed")
    return agreement


def get_agreement(booking_id, user_id, role):
    # This also checks that the booking belongs to the user (or that they're an admin).
    booking_service.get_booking(booking_id, user_id, role)

    agreement = agreement_rep.get_by_booking(booking_id)
    if not agreement:
        raise AppError("No signed agreement for this booking", 404)
    return agreement