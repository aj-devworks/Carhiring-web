from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.schemas.payment_sch import PaymentInputSchema, PaymentSchema
from app.services import payment_service

payment_bp = Blueprint("payments", __name__, url_prefix="/api/payments")


@payment_bp.post("/stk")
@jwt_required()
def start_payment():
    data = PaymentInputSchema().load(request.get_json(silent=True) or {})
    payment = payment_service.start_payment(int(get_jwt_identity()), data)
    return jsonify({"payment": PaymentSchema().dump(payment)}), 201


@payment_bp.get("/booking/<int:booking_id>")
@jwt_required()
def payment_status(booking_id):
    payment = payment_service.get_payment_status(
        booking_id, int(get_jwt_identity()), get_jwt().get("role")
    )
    return jsonify({"payment": PaymentSchema().dump(payment)})


@payment_bp.post("/callback")
def callback():
    """Public route: Safaricom calls this when a payment finishes."""
    payment_service.handle_callback(request.get_json(silent=True) or {})
    # Always answer 200 so Safaricom doesn't keep retrying.
    return jsonify({"ResultCode": 0, "ResultDesc": "Accepted"})