import VehicleCard from "./VehicleCard";
import { useVehicles } from "../../hooks/useVehicles";

function VehicleListPage({ title, subtitle, type }) {
  const { vehicles, loading } = useVehicles();
  const filtered = vehicles.filter((v) => v.type === type);

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-gray-900">
            {title}
          </h1>
          <p className="mt-3 text-gray-600">{subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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

export default VehicleListPage;
