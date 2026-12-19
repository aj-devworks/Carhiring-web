from app.repositories import vehicle_rep
from app.schemas.vehicle_sch import VEHICLE_TYPES
from app.utils.error_handlers import AppError


def list_vehicles(vehicle_type=None):
    if vehicle_type and vehicle_type not in VEHICLE_TYPES:
        raise AppError("Unknown vehicle type", 400)
    return vehicle_rep.get_all(vehicle_type)


def get_vehicle(vehicle_id):
    vehicle = vehicle_rep.get_by_id(vehicle_id)
    if not vehicle:
        raise AppError("Vehicle not found", 404)
    return vehicle


def create_vehicle(data):
    return vehicle_rep.create(data)


def update_vehicle(vehicle_id, data):
    vehicle = get_vehicle(vehicle_id)
    return vehicle_rep.update(vehicle, data)


def delete_vehicle(vehicle_id):
    vehicle = get_vehicle(vehicle_id)

    # Past bookings point to this vehicle, so deleting it would break them.
    if vehicle.bookings:
        raise AppError(
            "This vehicle has bookings and can't be deleted. Mark it unavailable instead.",
            409,
        )

    vehicle_rep.delete(vehicle)