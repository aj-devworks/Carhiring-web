from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.schemas.agreement_sch import AgreementInputSchema, AgreementSchema
from app.services import agreement_service

agreement_bp = Blueprint("agreements", __name__, url_prefix="/api/agreements")


@agreement_bp.post("")
@jwt_required()
def sign_agreement():
    data = AgreementInputSchema().load(request.get_json(silent=True) or {})
    agreement = agreement_service.sign_agreement(
        int(get_jwt_identity()), data, request.remote_addr
    )
    return jsonify({"agreement": AgreementSchema().dump(agreement)}), 201


@agreement_bp.get("/booking/<int:booking_id>")
@jwt_required()
def get_agreement(booking_id):
    agreement = agreement_service.get_agreement(
        booking_id, int(get_jwt_identity()), get_jwt().get("role")
    )
    return jsonify({"agreement": AgreementSchema().dump(agreement)})