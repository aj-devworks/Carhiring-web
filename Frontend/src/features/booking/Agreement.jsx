import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FileSignature } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import client, { getErrorMessage } from "../../api/client";

const terms = [
  "The renter must hold a valid driving licence for the full rental period.",
  "The vehicle must be returned on the agreed date, in the same condition and with the same fuel level.",
  "The renter is responsible for any traffic fines or damage caused during the rental period.",
  "Late returns are charged at the daily rental rate for each extra day.",
  "The vehicle must not be used for racing, towing or any illegal activity.",
  "OmarRaam may cancel the booking if any of these terms are broken.",
];

const formatDate = (s) => new Date(`${s}T00:00:00`).toLocaleDateString();

function Agreement() {
  const { id } = useParams(); // booking id
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const signature = watch("signature");

  useEffect(() => {
    let cancelled = false;

    client
      .get(`/bookings/${id}`)
      .then(({ data }) => {
        if (cancelled) return;
        const b = data.booking;
        if (b.status === "pending") {
          navigate(`/payment/${b.id}`, { replace: true });
        } else if (b.status === "signed") {
          navigate(`/confirmation/${b.id}`, { replace: true });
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

  const onSubmit = async (data) => {
    try {
      await client.post("/agreements", {
        bookingId: Number(id),
        agreed: data.agreed,
        signature: data.signature,
      });
      toast.success("Agreement signed");
      navigate(`/confirmation/${id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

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

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          Rental Agreement
        </h1>
        <p className="mt-2 text-gray-600">
          Please read the terms below and sign to continue.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-6 rounded-2xl bg-white p-8 shadow-lg"
        >
          <div className="max-h-72 overflow-y-auto rounded-lg border border-gray-200 bg-gray-50 p-5">
            <p className="text-sm font-semibold text-gray-900">
              Vehicle: {booking.vehicle.name}
            </p>
            <p className="mt-1 text-sm text-gray-600">
              Period: {formatDate(booking.startDate)} to{" "}
              {formatDate(booking.endDate)} ({booking.days} days)
            </p>
            <p className="mt-1 text-xs tracking-wider text-yellow-700">
              {booking.reference}
            </p>

            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-gray-700">
              {terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ol>
          </div>

          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-yellow-500"
              {...register("agreed", {
                required: "You must accept the terms to continue",
              })}
            />
            I have read and agree to the rental terms above.
          </label>
          {errors.agreed && (
            <p className="-mt-4 text-sm text-red-600">
              {errors.agreed.message}
            </p>
          )}

          <Input
            label="Sign with your full name"
            placeholder="Your full name"
            error={errors.signature?.message}
            {...register("signature", {
              required: "Your signature is required",
              minLength: { value: 3, message: "Enter your full name" },
            })}
          />

          {signature && (
            <div className="rounded-lg border border-dashed border-gray-300 p-4 text-center">
              <p className="font-display text-3xl italic text-gray-900">
                {signature}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Signed on {new Date().toLocaleDateString()}
              </p>
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            <span className="inline-flex items-center justify-center gap-2">
              <FileSignature size={18} />
              {isSubmitting ? "Signing..." : "Sign Agreement"}
            </span>
          </Button>
        </form>
      </div>
    </section>
  );
}

export default Agreement;
