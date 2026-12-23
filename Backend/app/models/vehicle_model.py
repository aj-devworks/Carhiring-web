from datetime import datetime, timezone
from sqlalchemy import false
from app.extensions import db


class Vehicle(db.Model):
    __tablename__ = "vehicles"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    type = db.Column(db.String(20), nullable=False, index=True)  # car, bike, group, tourist
    image = db.Column(db.String(255))  # path to the photo, e.g. /uploads/prado.jpg
    seats = db.Column(db.Integer, nullable=False)
    transmission = db.Column(db.String(20), nullable=False)
    fuel = db.Column(db.String(20), nullable=False)
    price_per_day = db.Column(db.Integer, nullable=False)  # KES
    available = db.Column(db.Boolean, nullable=False, default=True)
    archived = db.Column(
        db.Boolean, nullable=False, default=False, server_default=false()
    )
    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )