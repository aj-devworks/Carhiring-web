import cloudinary
import cloudinary.uploader
from flask import current_app
from werkzeug.utils import secure_filename
from app.utils.error_handlers import AppError

ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png", "webp"}


def save_image(file):
    """Uploads a photo to Cloudinary and returns its public https link."""
    filename = secure_filename(file.filename or "")
    extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""

    if extension not in ALLOWED_EXTENSIONS:
        raise AppError("Photo must be a JPG, PNG or WEBP image", 400)

    cfg = current_app.config
    cloudinary.config(
        cloud_name=cfg["CLOUDINARY_CLOUD_NAME"],
        api_key=cfg["CLOUDINARY_API_KEY"],
        api_secret=cfg["CLOUDINARY_API_SECRET"],
        secure=True,
    )

    try:
        result = cloudinary.uploader.upload(
            file.stream, folder="azamcars", resource_type="image"
        )
    except Exception as e:
        current_app.logger.error("Cloudinary upload error: %s", e)
        raise AppError("Could not upload the photo. Please try again.", 502)

    return result["secure_url"]