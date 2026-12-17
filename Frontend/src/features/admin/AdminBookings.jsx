import { ClipboardList } from "lucide-react";
import { useBookings } from "../../hooks/useBookings";

function AdminBookings() {
  const { bookings } = useBookings();

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          All Bookings
        </h1>
        <p className="mt-2 text-gray-600">See who rented what, and when.</p>

        {bookings.length === 0 ? (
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
                    <td className="px-6 py-4 text-gray-700">{b.userEmail}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {b.vehicleName}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {b.startDate.toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {b.endDate.toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-display italic text-gray-900">
                      {b.signature}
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
