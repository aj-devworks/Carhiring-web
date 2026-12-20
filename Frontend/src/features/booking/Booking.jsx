import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import Button from "../../components/ui/Button";
import { useVehicles } from "../../hooks/useVehicles";
import client, { getErrorMessage, imageUrl } from "../../api/client";

// Format as YYYY-MM-DD using local time, so the date doesn't shift a day.
const toDateString = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

const daysBetween = (start, end) => {
  const a = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const b = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.max(1, Math.round((b - a) / (1000 * 60 * 60 * 24)));
};

function Booking() {
  const { vehicles, loading } = useVehicles();
  const { id } = useParams();
  const navigate = useNavigate();
  const vehicle = vehicles.find((v) => v.id === Number(id));

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [submitting, setSubmitting] = useState(false);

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

  if (!vehicle.available) {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          This vehicle is currently unavailable
        </h1>
        <p className="mt-3 text-gray-600">
          Please choose another vehicle or check back later.
        </p>
        <Link
          to="/cars"
          className="mt-6 inline-block rounded-full bg-yellow-500 px-8 py-3 font-semibold text-gray-900 hover:bg-yellow-400"
        >
          Browse Vehicles
        </Link>
      </section>
    );
  }

  // This is only an estimate. The server calculates the real total.
  const days = startDate && endDate ? daysBetween(startDate, endDate) : 0;
  const total = days * vehicle.pricePerDay;

  const handleContinue = async () => {
    if (!startDate || !endDate) {
      toast.error("Please select pickup and return dates");
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await client.post("/bookings", {
        vehicleId: vehicle.id,
        startDate: toDateString(startDate),
        endDate: toDateString(endDate),
      });
      navigate(`/payment/${data.booking.id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          to={`/cars/${vehicle.id}`}
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-yellow-600"
        >
          <ArrowLeft size={16} /> Back to vehicle
        </Link>

        <h1 className="mt-6 font-display text-3xl font-bold text-gray-900">
          Book {vehicle.name}
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-5 rounded-2xl bg-white p-8 shadow-lg">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Pickup Date
              </label>
              <DatePicker
                selected={startDate}
                onChange={(date) => {
                  setStartDate(date);
                  if (endDate && date > endDate) setEndDate(null);
                }}
                minDate={new Date()}
                placeholderText="Select pickup date"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Return Date
              </label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                minDate={startDate || new Date()}
                placeholderText="Select return date"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <img
              src={imageUrl(vehicle.image)}
              alt={vehicle.name}
              className="h-40 w-full rounded-xl object-cover"
            />
            <h2 className="mt-4 text-xl font-semibold text-gray-900">
              {vehicle.name}
            </h2>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p className="flex justify-between">
                <span>Price per day</span>
                <span>KES {vehicle.pricePerDay.toLocaleString()}</span>
              </p>
              <p className="flex justify-between">
                <span>Days</span>
                <span>{days}</span>
              </p>
            </div>

            <p className="mt-4 flex justify-between border-t pt-4 text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>KES {total.toLocaleString()}</span>
            </p>

            <Button
              onClick={handleContinue}
              disabled={submitting}
              className="mt-6 w-full"
            >
              {submitting ? "Creating booking..." : "Continue"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Booking;
