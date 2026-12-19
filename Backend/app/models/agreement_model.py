from datetime import datetime, timezone
from app.extensions import db


class Agreement(db.Model):
    __tablename__ = "agreements"

    id = db.Column(db.Integer, primary_key=True)
    booking_id = db.Column(
        db.Integer, db.ForeignKey("bookings.id"), unique=True, nullable=False
    )

    signature = db.Column(db.String(120), nullable=False)  # typed full name
    terms_version = db.Column(db.String(20), nullable=False, default="v1")
    ip_address = db.Column(db.String(45))
    signed_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    booking = db.relationship(
        "Booking", backref=db.backref("agreement", uselist=False)
    )