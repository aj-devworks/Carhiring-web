from datetime import date
from marshmallow import Schema, fields, validates_schema, ValidationError
from app.schemas.vehicle_sch import VehicleSchema
from app.schemas.user_sch import UserSchema


class BookingInputSchema(Schema):
    vehicle_id = fields.Int(required=True, data_key="vehicleId")
    start_date = fields.Date(required=True, data_key="startDate")
    end_date = fields.Date(required=True, data_key="endDate")

    @validates_schema
    def check_dates(self, data, **kwargs):
        if data["start_date"] < date.today():
            raise ValidationError("Pickup date cannot be in the past", "startDate")
        if data["end_date"] < data["start_date"]:
            raise ValidationError("Return date must be after pickup", "endDate")


class BookingSchema(Schema):
    id = fields.Int(dump_only=True)
    reference = fields.Str(dump_only=True)
    vehicle = fields.Nested(VehicleSchema, dump_only=True)
    user = fields.Nested(UserSchema, dump_only=True)
    start_date = fields.Date(dump_only=True, data_key="startDate")
    end_date = fields.Date(dump_only=True, data_key="endDate")
    days = fields.Int(dump_only=True)
    total = fields.Int(dump_only=True)
    status = fields.Str(dump_only=True)
    created_at = fields.DateTime(dump_only=True, data_key="createdAt")
    signed_by = fields.Function(
        lambda b: b.agreement.signature if b.agreement else None,
        dump_only=True,
        data_key="signedBy",
    )