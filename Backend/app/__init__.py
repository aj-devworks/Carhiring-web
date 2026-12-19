import os
from flask import Flask,send_from_directory
from config import Config
from app.extensions import db, migrate, jwt, cors 
from app import models  # noqa: F401  (so migrations can see the tables)
from app.utils.error_handlers import register_error_handlers
from app.routes.auth_route import auth_bp 
from app.routes.auth_route import auth_bp
from app.routes.vehicle_route import vehicle_bp 
from app.routes.booking_route import booking_bp 
from app.routes.payment_route import payment_bp 
from app.routes.agreement_route import agreement_bp 






def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(app, origins=app.config["CORS_ORIGINS"])

    # Blueprints 
    register_error_handlers(app) 
    app.register_blueprint(auth_bp)
    app.register_blueprint(vehicle_bp)
    app.register_blueprint(booking_bp) 
    app.register_blueprint(payment_bp) 
    app.register_blueprint(agreement_bp)

    @app.get("/api/health")
    def health():
        return {"status": "ok"}
    @app.get("/uploads/<path:filename>")
    def uploaded_file(filename):
        return send_from_directory(app.config["UPLOAD_FOLDER"], filename)    

    return app