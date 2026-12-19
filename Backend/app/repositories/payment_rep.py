from datetime import datetime, timezone
from app.extensions import db
from app.models.payment_model import Payment


def get_by_id(payment_id):
    return db.session.get(Payment, payment_id)


def get_by_checkout_request_id(checkout_request_id):
    return Payment.query.filter_by(checkout_request_id=checkout_request_id).first()


def get_latest_for_booking(booking_id):
    return (
        Payment.query.filter_by(booking_id=booking_id)
        .order_by(Payment.created_at.desc())
        .first()
    )


def has_successful_payment(booking_id):
    return (
        db.session.query(Payment.id)
        .filter_by(booking_id=booking_id, status="success")
        .first()
        is not None
    )


def create(data):
    payment = Payment(**data)
    db.session.add(payment)
    db.session.commit()
    return payment


def save_request_ids(payment, merchant_request_id, checkout_request_id):
    payment.merchant_request_id = merchant_request_id
    payment.checkout_request_id = checkout_request_id
    db.session.commit()
    return payment


def mark_success(payment, receipt):
    payment.status = "success"
    payment.mpesa_receipt = receipt
    payment.result_desc = "Payment successful"
    payment.paid_at = datetime.now(timezone.utc)
    db.session.commit()
    return payment


def mark_failed(payment, description):
    payment.status = "failed"
    payment.result_desc = description
    db.session.commit()
    return payment