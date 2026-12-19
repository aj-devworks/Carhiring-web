import os
import uuid
from flask import current_app
from werkzeug.utils import secure_filename
from app.utils.error_handlers import AppError

ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png", "webp"}


def save_image(file):
    filename = secure_filename(file.filename or "")
    extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""

    if extension not in ALLOWED_EXTENSIONS:
        raise AppError("Photo must be a JPG, PNG or WEBP image", 400)

    # A random name stops two uploads from overwriting each other.
    new_name = f"{uuid.uuid4().hex}.{extension}"
    file.save(os.path.join(current_app.config["UPLOAD_FOLDER"], new_name))
    return f"/uploads/{new_name}"