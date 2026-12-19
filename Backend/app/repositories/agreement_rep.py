from app.extensions import db
from app.models.agreement_model import Agreement


def get_by_booking(booking_id):
    return Agreement.query.filter_by(booking_id=booking_id).first()


def create(data):
    agreement = Agreement(**data)
    db.session.add(agreement)
    db.session.commit()
    return agreement