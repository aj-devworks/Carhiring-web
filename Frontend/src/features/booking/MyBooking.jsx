import { Link } from "react-router-dom";
import { CalendarDays, ClipboardList } from "lucide-react";
import { useBookings } from "../../hooks/useBookings";
import { useAuth } from "../../hooks/useAuth";

function MyBookings() {
  const { bookings } = useBookings();
  const { user } = useAuth();

  const myBookings = bookings.filter((b) => b.userEmail === user.email);

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          My Bookings
        </h1>
        <p className="mt-2 text-gray-600">
          Your rentals and their booking references.
        </p>

        {myBookings.length === 0 ? (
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
            {myBookings.map((b) => (
              <div
                key={b.id}
                className="flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-lg sm:flex-row"
              >
                <img
                  src={b.image}
                  alt={b.vehicleName}
                  className="h-32 w-full rounded-xl object-cover sm:w-48"
                />

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {b.vehicleName}
                    </h2>
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold tracking-wider text-yellow-700">
                      {b.reference}
                    </span>
                  </div>

                  <p className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                    <CalendarDays size={16} />
                    {b.startDate.toLocaleDateString()} to{" "}
                    {b.endDate.toLocaleDateString()} ({b.days} days)
                  </p>

                  <p className="mt-3 text-lg font-bold text-gray-900">
                    KES {b.total.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyBookings;
