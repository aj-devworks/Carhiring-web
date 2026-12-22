import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import client from "../../api/client";

const formatDate = (s) => new Date(`${s}T00:00:00`).toLocaleDateString();

const STATUS_STYLE = {
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-blue-100 text-blue-700",
  signed: "bg-green-100 text-green-700",
  completed: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-700",
};

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get("/bookings")
      .then(({ data }) => setBookings(data.bookings))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          All Bookings
        </h1>
        <p className="mt-2 text-gray-600">See who rented what, and when.</p>

        {loading ? (
          <p className="mt-10 text-center text-gray-500">Loading...</p>
        ) : bookings.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-12 text-center shadow-lg">
            <ClipboardList size={48} className="mx-auto text-gray-300" />
            <p className="mt-4 text-gray-600">No bookings yet.</p>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-4">Reference</th>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Pickup</th>
                  <th className="px-6 py-4">Return</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Signed By</th>
                  <th className="px-6 py-4 text-right">Total (KES)</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-t">
                    <td className="px-6 py-4 font-semibold tracking-wider text-yellow-700">
                      {b.reference}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      <p className="font-medium text-gray-900">
                        {b.user.full_name}
                      </p>
                      <p className="text-xs text-gray-500">{b.user.email}</p>
                      <p className="text-xs text-gray-500">{b.user.phone}</p>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {b.vehicle.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(b.startDate)}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(b.endDate)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          STATUS_STYLE[b.status] || ""
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-display italic text-gray-900">
                      {b.signedBy || "-"}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-gray-900">
                      {b.total.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminBookings;
