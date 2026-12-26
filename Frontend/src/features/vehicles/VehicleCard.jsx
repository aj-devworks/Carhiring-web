import { Link } from "react-router-dom";
import { Users, Settings2, Fuel } from "lucide-react";
import { FALLBACK_IMAGE, imageUrl } from "../../api/client";

function VehicleCard({ vehicle }) {
  const { id, name, image, seats, transmission, fuel, pricePerDay, available } =
    vehicle;

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg">
      <img
        src={imageUrl(image)}
        alt={name}
        onError={(e) => {
          e.currentTarget.onerror = null; // stops an endless retry loop
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              available
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {available ? "Available" : "Booked"}
          </span>
        </div>

        <div className="mt-4 flex gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <Users size={16} /> {seats}
          </span>
          <span className="flex items-center gap-1">
            <Settings2 size={16} /> {transmission}
          </span>
          <span className="flex items-center gap-1">
            <Fuel size={16} /> {fuel}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xl font-bold text-gray-900">
            KES {pricePerDay.toLocaleString()}
            <span className="text-sm font-normal text-gray-500"> /day</span>
          </p>
          <Link
            to={`/cars/${id}`}
            className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-gray-900 hover:bg-yellow-400"
          >
            Rent Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VehicleCard;
