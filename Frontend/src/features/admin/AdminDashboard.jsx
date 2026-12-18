import { Car, CheckCircle, KeyRound, ClipboardList } from "lucide-react";
import { useVehicles } from "../../hooks/useVehicles";
import { useBookings } from "../../hooks/useBookings";

function AdminDashboard() {
  const { vehicles } = useVehicles();
  const { bookings } = useBookings();

  const revenue = bookings.reduce((sum, b) => sum + b.total, 0);

  const stats = [
    { icon: Car, label: "Total Vehicles", value: vehicles.length },
    {
      icon: CheckCircle,
      label: "Available",
      value: vehicles.filter((v) => v.available).length,
    },
    {
      icon: KeyRound,
      label: "Booked",
      value: vehicles.filter((v) => !v.available).length,
    },
    { icon: ClipboardList, label: "Bookings", value: bookings.length },
  ];

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          Dashboard
        </h1>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl bg-white p-6 shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                <Icon size={24} />
              </div>
              <p className="mt-4 text-3xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-600">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-gray-900 p-8 text-white">
          <p className="text-sm text-gray-300">Total Revenue</p>
          <p className="mt-2 font-display text-4xl font-bold text-yellow-500">
            KES {revenue.toLocaleString()}
          </p>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;
