from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.schemas.user_sch import SignupSchema, LoginSchema, UserSchema
from app.services import auth_service
from app.repositories import user_rep
from app.utils.error_handlers import AppError

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.post("/signup")
def signup():
    data = SignupSchema().load(request.get_json(silent=True) or {})
    user = auth_service.signup(data)
    return jsonify({"user": UserSchema().dump(user)}), 201


@auth_bp.post("/login")
def login():
    data = LoginSchema().load(request.get_json(silent=True) or {})
    user, token = auth_service.login(data)
    return jsonify({"user": UserSchema().dump(user), "token": token})


@auth_bp.get("/me")
@jwt_required()
def me():
    user = user_rep.get_by_id(int(get_jwt_identity()))
    if not user:
        raise AppError("User not found", 404)
    return jsonify({"user": UserSchema().dump(user)})