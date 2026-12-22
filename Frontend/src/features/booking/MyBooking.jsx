import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ClipboardList } from "lucide-react";
import client, { imageUrl } from "../../api/client";

const formatDate = (s) => new Date(`${s}T00:00:00`).toLocaleDateString();

const STATUS = {
  pending: {
    label: "Awaiting payment",
    style: "bg-yellow-100 text-yellow-700",
  },
  paid: { label: "Paid, sign agreement", style: "bg-blue-100 text-blue-700" },
  signed: { label: "Confirmed", style: "bg-green-100 text-green-700" },
  completed: { label: "Completed", style: "bg-gray-100 text-gray-700" },
  cancelled: { label: "Cancelled", style: "bg-red-100 text-red-700" },
};

function nextAction(b) {
  if (b.status === "pending")
    return { to: `/payment/${b.id}`, label: "Pay now" };
  if (b.status === "paid")
    return { to: `/agreement/${b.id}`, label: "Sign agreement" };
  if (b.status === "signed")
    return { to: `/confirmation/${b.id}`, label: "View details" };
  return null;
}

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get("/bookings/mine")
      .then(({ data }) => setBookings(data.bookings))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          My Bookings
        </h1>
        <p className="mt-2 text-gray-600">
          Your rentals and their booking references.
        </p>

        {loading ? (
          <p className="mt-10 text-center text-gray-500">Loading...</p>
        ) : bookings.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-12 text-center shadow-lg">
            <ClipboardList size={48} className="mx-auto text-gray-300" />
            <p className="mt-4 text-gray-600">You have no bookings yet.</p>
            <Link
              to="/cars"
              className="mt-6 inline-block rounded-full bg-yellow-500 px-8 py-3 font-semibold text-gray-900 hover:bg-yellow-400"
            >
              Browse Vehicles
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {bookings.map((b) => {
              const status = STATUS[b.status] || STATUS.pending;
              const action = nextAction(b);

              return (
                <div
                  key={b.id}
                  className="flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-lg sm:flex-row"
                >
                  <img
                    src={imageUrl(b.vehicle.image)}
                    alt={b.vehicle.name}
                    className="h-32 w-full rounded-xl object-cover sm:w-48"
                  />

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-lg font-semibold text-gray-900">
                        {b.vehicle.name}
                      </h2>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold tracking-wider text-gray-700">
                        {b.reference}
                      </span>
                    </div>

                    <p className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                      <CalendarDays size={16} />
                      {formatDate(b.startDate)} to {formatDate(b.endDate)} (
                      {b.days} days)
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-lg font-bold text-gray-900">
                        KES {b.total.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${status.style}`}
                        >
                          {status.label}
                        </span>
                        {action && (
                          <Link
                            to={action.to}
                            className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-gray-900 hover:bg-yellow-400"
                          >
                            {action.label}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyBookings;
