from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.schemas.booking_sch import BookingInputSchema, BookingSchema
from app.services import booking_service
from app.utils.admin_required import admin_required

booking_bp = Blueprint("bookings", __name__, url_prefix="/api/bookings")


@booking_bp.post("")
@jwt_required()
def create_booking():
    data = BookingInputSchema().load(request.get_json(silent=True) or {})
    booking = booking_service.create_booking(int(get_jwt_identity()), data)
    return jsonify({"booking": BookingSchema().dump(booking)}), 201


@booking_bp.get("/mine")
@jwt_required()
def my_bookings():
    bookings = booking_service.list_my_bookings(int(get_jwt_identity()))
    return jsonify({"bookings": BookingSchema(many=True).dump(bookings)})


@booking_bp.get("")
@admin_required
def all_bookings():
    bookings = booking_service.list_all_bookings()
    return jsonify({"bookings": BookingSchema(many=True).dump(bookings)})


@booking_bp.get("/<int:booking_id>")
@jwt_required()
def get_booking(booking_id):
    booking = booking_service.get_booking(
        booking_id, int(get_jwt_identity()), get_jwt().get("role")
    )
    return jsonify({"booking": BookingSchema().dump(booking)})