from marshmallow import Schema, fields, validate

VEHICLE_TYPES = ["car", "bike", "group", "tourist"]


class VehicleInputSchema(Schema):
    """Used for creating a vehicle. For updates, load it with partial=True."""

    name = fields.Str(required=True, validate=validate.Length(min=2, max=120))
    type = fields.Str(required=True, validate=validate.OneOf(VEHICLE_TYPES))
    image = fields.Str(load_default=None)
    seats = fields.Int(required=True, validate=validate.Range(min=1, max=100))
    transmission = fields.Str(
        required=True, validate=validate.OneOf(["Automatic", "Manual"])
    )
    fuel = fields.Str(
        required=True,
        validate=validate.OneOf(["Petrol", "Diesel", "Hybrid", "Electric"]),
    )
    price_per_day = fields.Int(
        required=True, data_key="pricePerDay", validate=validate.Range(min=1)
    )
    available = fields.Bool(load_default=True)


class VehicleSchema(Schema):
    """Used for sending vehicles back in responses."""

    id = fields.Int(dump_only=True)
    name = fields.Str(dump_only=True)
    type = fields.Str(dump_only=True)
    image = fields.Str(dump_only=True)
    seats = fields.Int(dump_only=True)
    transmission = fields.Str(dump_only=True)
    fuel = fields.Str(dump_only=True)
    price_per_day = fields.Int(dump_only=True, data_key="pricePerDay")
    available = fields.Bool(dump_only=True)