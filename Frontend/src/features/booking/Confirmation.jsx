import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CheckCircle, KeyRound, MapPin, IdCard } from "lucide-react";
import client, { imageUrl } from "../../api/client";

const formatDate = (s) => new Date(`${s}T00:00:00`).toLocaleDateString();

function Confirmation() {
  const { id } = useParams(); // booking id
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    client
      .get(`/bookings/${id}`)
      .then(({ data }) => {
        if (cancelled) return;
        const b = data.booking;
        if (b.status === "pending") {
          navigate(`/payment/${b.id}`, { replace: true });
        } else if (b.status === "paid") {
          navigate(`/agreement/${b.id}`, { replace: true });
        } else {
          setBooking(b);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, navigate]);

  if (loading) {
    return <p className="px-6 py-20 text-center text-gray-500">Loading...</p>;
  }

  if (!booking) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          Booking not found
        </h1>
        <Link to="/cars" className="mt-4 inline-block text-yellow-600">
          Back to vehicles
        </Link>
      </section>
    );
  }

  const { vehicle } = booking;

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
              {booking.reference}
            </p>
          </div>

          <div className="mt-4 flex gap-4">
            <img
              src={imageUrl(vehicle.image)}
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
              <span>{formatDate(booking.startDate)}</span>
            </p>
            <p className="flex justify-between">
              <span>Return</span>
              <span>{formatDate(booking.endDate)}</span>
            </p>
            <p className="flex justify-between">
              <span>Days</span>
              <span>{booking.days}</span>
            </p>
            <p className="flex justify-between">
              <span>Signed by</span>
              <span className="font-display italic text-gray-900">
                {booking.signedBy}
              </span>
            </p>
          </div>

          <p className="mt-4 flex justify-between border-t pt-4 text-lg font-bold text-gray-900">
            <span>Total paid</span>
            <span>KES {booking.total.toLocaleString()}</span>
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

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/my-bookings"
            className="rounded-full bg-yellow-500 px-8 py-3 font-semibold text-gray-900 hover:bg-yellow-400"
          >
            My Bookings
          </Link>
          <Link
            to="/"
            className="rounded-full border border-gray-300 px-8 py-3 font-semibold text-gray-700 hover:bg-gray-100"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Confirmation;
