from datetime import datetime, timedelta, timezone

from sqlalchemy import select
from sqlalchemy.orm import joinedload

from app.extensions import db
from app.models.booking_model import Booking
from app.models.payment_model import Payment

ACTIVE_STATUSES = ["pending", "paid", "signed"]

HOLD_MINUTES = 15  # how long an unpaid booking keeps a vehicle
PAYMENT_GRACE_MINUTES = 5  # don't expire a booking with a very recent payment prompt


def _with_relations():
    return Booking.query.options(
        joinedload(Booking.vehicle),
        joinedload(Booking.user),
        joinedload(Booking.agreement),
    )


def get_by_id(booking_id):
    return _with_relations().filter_by(id=booking_id).first()


def get_by_reference(reference):
    return _with_relations().filter_by(reference=reference).first()


def reference_exists(reference):
    return db.session.query(Booking.id).filter_by(reference=reference).first() is not None


def get_by_user(user_id):
    return (
        _with_relations()
        .filter_by(user_id=user_id)
        .order_by(Booking.created_at.desc())
        .all()
    )


def get_all():
    return _with_relations().order_by(Booking.created_at.desc()).all()


def has_overlap(vehicle_id, start_date, end_date):
    """True if the vehicle already has an active booking that touches these dates."""
    return (
        db.session.query(Booking.id)
        .filter(
            Booking.vehicle_id == vehicle_id,
            Booking.status.in_(ACTIVE_STATUSES),
            Booking.start_date <= end_date,
            Booking.end_date >= start_date,
        )
        .first()
        is not None
    )


def expire_stale_pending():
    """Cancels unpaid bookings that have held a vehicle for too long."""
    now = datetime.now(timezone.utc)
    cutoff = now - timedelta(minutes=HOLD_MINUTES)
    grace = now - timedelta(minutes=PAYMENT_GRACE_MINUTES)

    # Bookings with a payment prompt sent very recently are still being paid.
    in_progress = select(Payment.booking_id).where(
        Payment.status == "pending", Payment.created_at > grace
    )

    count = Booking.query.filter(
        Booking.status == "pending",
        Booking.created_at < cutoff,
        ~Booking.id.in_(in_progress),
    ).update({"status": "cancelled"}, synchronize_session=False)
    db.session.commit()
    return count


def create(data):
    booking = Booking(**data)
    db.session.add(booking)
    db.session.commit()
    return booking


def update_status(booking, status):
    booking.status = status
    db.session.commit()
    return booking