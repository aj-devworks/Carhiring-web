import secrets
import string
from app.repositories import booking_rep, vehicle_rep
from app.utils.error_handlers import AppError

_ALPHABET = string.ascii_uppercase + string.digits


def _new_reference():
    while True:
        reference = "OR-" + "".join(secrets.choice(_ALPHABET) for _ in range(6))
        if not booking_rep.reference_exists(reference):
            return reference


def create_booking(user_id, data):
    # Free up vehicles held by unpaid bookings before checking availability.
    booking_rep.expire_stale_pending()

    vehicle = vehicle_rep.get_by_id(data["vehicle_id"])
    if not vehicle:
        raise AppError("Vehicle not found", 404)
    if not vehicle.available:
        raise AppError("This vehicle is not available for booking", 409)

    start, end = data["start_date"], data["end_date"]
    if booking_rep.has_overlap(vehicle.id, start, end):
        raise AppError("This vehicle is already booked for those dates", 409)

    # The server works out the price, so the client can't change it.
    days = max(1, (end - start).days)
    total = days * vehicle.price_per_day

    return booking_rep.create(
        {
            "reference": _new_reference(),
            "user_id": user_id,
            "vehicle_id": vehicle.id,
            "start_date": start,
            "end_date": end,
            "days": days,
            "price_per_day": vehicle.price_per_day,
            "total": total,
            "status": "pending",
        }
    )


def get_booking(booking_id, user_id, role):
    booking = booking_rep.get_by_id(booking_id)

    # A client who asks for someone else's booking gets "not found",
    # so they can't tell whether that booking exists.
    if not booking or (role != "admin" and booking.user_id != user_id):
        raise AppError("Booking not found", 404)
    return booking


def list_my_bookings(user_id):
    booking_rep.expire_stale_pending()
    return booking_rep.get_by_user(user_id)


def list_all_bookings():
    booking_rep.expire_stale_pending()
    return booking_rep.get_all()