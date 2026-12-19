from datetime import datetime, timezone
from app.extensions import db


class Payment(db.Model):
    __tablename__ = "payments"

    id = db.Column(db.Integer, primary_key=True)
    booking_id = db.Column(db.Integer, db.ForeignKey("bookings.id"), nullable=False)

    phone = db.Column(db.String(20), nullable=False)  # M-Pesa number, 2547XXXXXXXX
    amount = db.Column(db.Integer, nullable=False)  # KES

    # pending -> success or failed
    status = db.Column(db.String(20), nullable=False, default="pending", index=True)

    # IDs that Safaricom returns, used to match the callback to this payment
    merchant_request_id = db.Column(db.String(100))
    checkout_request_id = db.Column(db.String(100), unique=True, index=True)
    mpesa_receipt = db.Column(db.String(50), unique=True)
    result_desc = db.Column(db.String(255))

    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )
    paid_at = db.Column(db.DateTime(timezone=True))

    booking = db.relationship("Booking", backref="payments")