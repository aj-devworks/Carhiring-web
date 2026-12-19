from app.extensions import db
from app.models.user_model import User


def get_by_id(user_id):
    return db.session.get(User, user_id)


def get_by_email(email):
    return User.query.filter_by(email=email.lower()).first()


def email_exists(email):
    return db.session.query(User.id).filter_by(email=email.lower()).first() is not None


def create(full_name, email, phone, password, role="client"):
    user = User(full_name=full_name, email=email.lower(), phone=phone, role=role)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    return user