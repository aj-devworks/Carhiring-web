import { useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { CheckCircle, KeyRound, MapPin, IdCard } from "lucide-react";
import { useVehicles } from "../../hooks/useVehicles";
function Confirmation() {
  const { vehicles } = useVehicles();
  const { id } = useParams();
  const { state } = useLocation();
  const vehicle = vehicles.find((v) => v.id === Number(id));

  // Mock reference. The backend will generate the real one later.
  const [reference] = useState(
    () => "OR-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
  );

  if (!vehicle || !state) return <Navigate to="/cars" replace />;

  const { startDate, endDate, days, total } = state;

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <CheckCircle size={56} className="mx-auto text-green-500" />
          <h1 className="mt-4 font-display text-3xl font-bold text-gray-900">
            Booking Confirmed
          </h1>
          <p className="mt-2 text-gray-600">
            Your payment is received and your agreement is signed.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-8 shadow-lg">
          <div className="flex items-center justify-between border-b pb-4">
            <p className="text-sm text-gray-500">Booking reference</p>
            <p className="font-bold tracking-wider text-gray-900">
              {reference}
            </p>
          </div>

          <div className="mt-4 flex gap-4">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="h-24 w-32 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {vehicle.name}
              </h2>
              <p className="text-sm text-gray-600">
                {vehicle.transmission} · {vehicle.fuel} · {vehicle.seats} seats
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2 text-sm text-gray-600">
            <p className="flex justify-between">
              <span>Pickup</span>
              <span>{startDate.toLocaleDateString()}</span>
            </p>
            <p className="flex justify-between">
              <span>Return</span>
              <span>{endDate.toLocaleDateString()}</span>
            </p>
            <p className="flex justify-between">
              <span>Days</span>
              <span>{days}</span>
            </p>
          </div>

          <p className="mt-4 flex justify-between border-t pt-4 text-lg font-bold text-gray-900">
            <span>Total paid</span>
            <span>KES {total.toLocaleString()}</span>
          </p>
        </div>

        <div className="mt-6 rounded-2xl bg-yellow-50 p-8">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <KeyRound size={20} className="text-yellow-600" />
            Collecting your keys
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-yellow-600" />
              Visit our office in Nairobi on your pickup date.
            </li>
            <li className="flex items-start gap-3">
              <IdCard size={18} className="mt-0.5 shrink-0 text-yellow-600" />
              Bring your national ID and driving licence, and show your booking
              reference.
            </li>
          </ul>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-block rounded-full bg-yellow-500 px-8 py-3 font-semibold text-gray-900 hover:bg-yellow-400"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Confirmation;
