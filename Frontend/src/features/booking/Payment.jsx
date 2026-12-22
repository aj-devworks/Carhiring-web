import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Smartphone } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import client, { getErrorMessage, imageUrl } from "../../api/client";

const formatDate = (s) => new Date(`${s}T00:00:00`).toLocaleDateString();
const POLL_MS = 3000;
const MAX_WAIT_MS = 120000;

function Payment() {
  const { id } = useParams(); // this is the booking id
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [waiting, setWaiting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // Load the booking.
  useEffect(() => {
    let cancelled = false;

    client
      .get(`/bookings/${id}`)
      .then(({ data }) => {
        if (cancelled) return;
        const b = data.booking;
        if (b.status === "paid") {
          navigate(`/agreement/${b.id}`, { replace: true });
        } else if (b.status === "signed") {
          navigate("/my-bookings", { replace: true });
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

  // After the prompt is sent, check the payment every few seconds.
  useEffect(() => {
    if (!waiting) return;
    const startedAt = Date.now();

    const timer = setInterval(async () => {
      try {
        const { data } = await client.get(`/payments/booking/${id}`);
        const status = data.payment.status;

        if (status === "success") {
          clearInterval(timer);
          setWaiting(false);
          toast.success("Payment received");
          navigate(`/agreement/${id}`, { replace: true });
        } else if (status === "failed") {
          clearInterval(timer);
          setWaiting(false);
          toast.error("Payment failed or was cancelled. Please try again.");
        } else if (Date.now() - startedAt > MAX_WAIT_MS) {
          clearInterval(timer);
          setWaiting(false);
          toast.error(
            "We didn't get a payment confirmation. If money was deducted, contact us with your booking reference.",
          );
        }
      } catch {
        // Network hiccup. Keep trying until the time runs out.
      }
    }, POLL_MS);

    return () => clearInterval(timer);
  }, [waiting, id, navigate]);

  const onSubmit = async (data) => {
    try {
      await client.post("/payments/stk", {
        bookingId: Number(id),
        phone: data.phone,
      });
      toast.success("Check your phone and enter your M-Pesa PIN");
      setWaiting(true);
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

  if (booking.status === "cancelled") {
    return (
      <section className="px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          This booking expired
        </h1>
        <p className="mt-3 text-gray-600">
          Unpaid bookings are released after 15 minutes. Please book again.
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

  const { vehicle } = booking;

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          Payment
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-2xl bg-white p-8 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
                <Smartphone size={22} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Pay with M-Pesa</p>
                <p className="text-sm text-gray-500">
                  You'll get a prompt on your phone.
                </p>
              </div>
            </div>

            <Input
              label="M-Pesa Phone Number"
              type="tel"
              placeholder="0712345678"
              disabled={waiting}
              error={errors.phone?.message}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^(07|01)\d{8}$/,
                  message: "Enter a valid number, e.g. 0712345678",
                },
              })}
            />

            <Button
              type="submit"
              disabled={isSubmitting || waiting}
              className="w-full"
            >
              {isSubmitting
                ? "Sending prompt..."
                : waiting
                  ? "Waiting for payment..."
                  : `Pay KES ${booking.total.toLocaleString()}`}
            </Button>

            {waiting && (
              <p className="text-center text-sm text-gray-500">
                Enter your M-Pesa PIN on your phone. This page updates
                automatically.
              </p>
            )}
          </form>

          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <img
              src={imageUrl(vehicle.image)}
              alt={vehicle.name}
              className="h-40 w-full rounded-xl object-cover"
            />
            <h2 className="mt-4 text-xl font-semibold text-gray-900">
              {vehicle.name}
            </h2>
            <p className="mt-1 text-xs tracking-wider text-yellow-700">
              {booking.reference}
            </p>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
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
            </div>

            <p className="mt-4 flex justify-between border-t pt-4 text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>KES {booking.total.toLocaleString()}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Payment;
