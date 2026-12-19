from flask import Blueprint, request, jsonify
from app.schemas.vehicle_sch import VehicleInputSchema, VehicleSchema
from app.services import vehicle_service
from app.utils.admin_required import admin_required
from app.utils.error_handlers import AppError
from app.utils.uploads import save_image

vehicle_bp = Blueprint("vehicles", __name__, url_prefix="/api/vehicles")


def _payload():
    """Read form fields (photo upload) or JSON, whichever the client sent."""
    if request.mimetype == "multipart/form-data":
        return request.form.to_dict()
    return request.get_json(silent=True) or {}


@vehicle_bp.get("")
def list_vehicles():
    vehicles = vehicle_service.list_vehicles(request.args.get("type"))
    return jsonify({"vehicles": VehicleSchema(many=True).dump(vehicles)})


@vehicle_bp.get("/<int:vehicle_id>")
def get_vehicle(vehicle_id):
    vehicle = vehicle_service.get_vehicle(vehicle_id)
    return jsonify({"vehicle": VehicleSchema().dump(vehicle)})


@vehicle_bp.post("")
@admin_required
def create_vehicle():
    data = VehicleInputSchema().load(_payload())

    photo = request.files.get("image")
    if not photo:
        raise AppError("Photo is required", 400)
    data["image"] = save_image(photo)

    vehicle = vehicle_service.create_vehicle(data)
    return jsonify({"vehicle": VehicleSchema().dump(vehicle)}), 201


@vehicle_bp.patch("/<int:vehicle_id>")
@admin_required
def update_vehicle(vehicle_id):
    data = VehicleInputSchema(partial=True).load(_payload())

    photo = request.files.get("image")
    if photo:
        data["image"] = save_image(photo)

    vehicle = vehicle_service.update_vehicle(vehicle_id, data)
    return jsonify({"vehicle": VehicleSchema().dump(vehicle)})


@vehicle_bp.delete("/<int:vehicle_id>")
@admin_required
def delete_vehicle(vehicle_id):
    vehicle_service.delete_vehicle(vehicle_id)
    return jsonify({"message": "Vehicle deleted"})