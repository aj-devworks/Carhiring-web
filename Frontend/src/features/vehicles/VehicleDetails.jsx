import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Users, Settings2, Fuel } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useVehicles } from "../../hooks/useVehicles";
import { FALLBACK_IMAGE, imageUrl } from "../../api/client";

function VehicleDetails() {
  const { vehicles, loading } = useVehicles();
  const { id } = useParams();
  const vehicle = vehicles.find((v) => v.id === Number(id));

  if (loading) {
    return <p className="px-6 py-20 text-center text-gray-500">Loading...</p>;
  }

  if (!vehicle) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          Vehicle not found
        </h1>
        <Link to="/cars" className="mt-4 inline-block text-yellow-600">
          Back to vehicles
        </Link>
      </section>
    );
  }

  const { name, image, seats, transmission, fuel, pricePerDay, available } =
    vehicle;

  return (
    <section className="px-6 py-12">
      <Helmet>
        <title>{name} is for rent in Nairobi | AzamCars</title>
        <meta
          name="description"
          content={`Rent a ${name} in Nairobi at KES ${pricePerDay.toLocaleString()} per day with AzamCars.`}
        />
      </Helmet>

      <div className="mx-auto max-w-5xl">
        <Link
          to="/cars"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-yellow-600"
        >
          <ArrowLeft size={16} /> Back to vehicles
        </Link>

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <img
            src={imageUrl(image)}
            alt={`${name} for rent in Nairobi`}
            onError={(e) => {
              e.currentTarget.onerror = null; // stops an endless retry loop
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="h-80 w-full rounded-2xl object-cover shadow"
          />

          <div>
            <h1 className="font-display text-4xl font-bold text-gray-900">
              {name} is for rent in Nairobi
            </h1>

            <span
              className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                available
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {available ? "Available" : "Booked"}
            </span>

            <div className="mt-6 flex flex-wrap gap-6 text-gray-700">
              <span className="flex items-center gap-2">
                <Users size={18} /> {seats} seats
              </span>
              <span className="flex items-center gap-2">
                <Settings2 size={18} /> {transmission}
              </span>
              <span className="flex items-center gap-2">
                <Fuel size={18} /> {fuel}
              </span>
            </div>

            <p className="mt-8 text-3xl font-bold text-gray-900">
              KES {pricePerDay.toLocaleString()}
              <span className="text-base font-normal text-gray-500"> /day</span>
            </p>

            {available ? (
              <Link
                to={`/book/${vehicle.id}`}
                className="mt-8 block w-full rounded-full bg-yellow-500 px-8 py-4 text-center font-semibold text-gray-900 hover:bg-yellow-400"
              >
                Book This Vehicle
              </Link>
            ) : (
              <button
                disabled
                className="mt-8 w-full cursor-not-allowed rounded-full bg-gray-300 px-8 py-4 font-semibold text-gray-900"
              >
                Not Available
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VehicleDetails;
