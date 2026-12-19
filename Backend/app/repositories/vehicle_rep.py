from app.extensions import db
from app.models.vehicle_model import Vehicle


def get_all(vehicle_type=None):
    query = Vehicle.query
    if vehicle_type:
        query = query.filter_by(type=vehicle_type)
    return query.order_by(Vehicle.created_at.desc()).all()


def get_by_id(vehicle_id):
    return db.session.get(Vehicle, vehicle_id)


def create(data):
    vehicle = Vehicle(**data)
    db.session.add(vehicle)
    db.session.commit()
    return vehicle


def update(vehicle, data):
    for field, value in data.items():
        setattr(vehicle, field, value)
    db.session.commit()
    return vehicle


def set_availability(vehicle, available):
    vehicle.available = available
    db.session.commit()
    return vehicle


def delete(vehicle):
    db.session.delete(vehicle)
    db.session.commit()