from flask import jsonify
from marshmallow import ValidationError
from app.extensions import db


class AppError(Exception):
    """Raise this in services for expected errors, e.g. AppError("Not found", 404)."""

    def __init__(self, message, status_code=400, errors=None):
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.errors = errors


def register_error_handlers(app):
    @app.errorhandler(AppError)
    def handle_app_error(e):
        body = {"error": e.message}
        if e.errors:
            body["errors"] = e.errors
        return jsonify(body), e.status_code

    @app.errorhandler(ValidationError)
    def handle_validation_error(e):
        return jsonify({"error": "Validation failed", "errors": e.messages}), 422

    @app.errorhandler(404)
    def handle_not_found(e):
        return jsonify({"error": "Not found"}), 404

    @app.errorhandler(405)
    def handle_method_not_allowed(e):
        return jsonify({"error": "Method not allowed"}), 405

    @app.errorhandler(413)
    def handle_too_large(e):
        return jsonify({"error": "File is too large (max 5 MB)"}), 413

    @app.errorhandler(500)
    def handle_server_error(e):
        db.session.rollback()
        return jsonify({"error": "Something went wrong on our side"}), 500