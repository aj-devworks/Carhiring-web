import { useState } from "react";
import VehicleCard from "./VehicleCard";
import { useVehicles } from "../../hooks/useVehicles";

const filters = [
  { label: "All", value: "all" },
  { label: "Cars", value: "car" },
  { label: "Bikes", value: "bike" },
  { label: "Group", value: "group" },
];

function Cars() {
  const { vehicles, loading } = useVehicles();
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? vehicles : vehicles.filter((v) => v.type === active);

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-gray-900">
            Our Vehicles
          </h1>
          <p className="mt-3 text-gray-600">
            Choose the ride that fits your trip.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {filters.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActive(value)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                active === value
                  ? "bg-yellow-500 text-gray-900"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        {loading && (
          <p className="mt-10 text-center text-gray-500">Loading vehicles...</p>
        )}

        {!loading && filtered.length === 0 && (
          <p className="mt-10 text-center text-gray-500">
            No vehicles in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}

export default Cars;
