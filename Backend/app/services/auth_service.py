from flask_jwt_extended import create_access_token
from app.repositories import user_rep
from app.utils.error_handlers import AppError


def signup(data):
    if user_rep.email_exists(data["email"]):
        raise AppError("An account with this email already exists", 409)

    return user_rep.create(
        full_name=data["full_name"],
        email=data["email"],
        phone=data["phone"],
        password=data["password"],
    )


def login(data):
    user = user_rep.get_by_email(data["email"])

    # Same message for a wrong email or a wrong password, so attackers
    # can't tell which emails have accounts.
    if not user or not user.check_password(data["password"]):
        raise AppError("Invalid email or password", 401)

    token = create_access_token(
        identity=str(user.id),
        additional_claims={"role": user.role},
    )
    return user, token