import {
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FileSignature } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useVehicles } from "../../hooks/useVehicles";
import { useBookings } from "../../hooks/useBookings";
import { useAuth } from "../../hooks/useAuth";

const terms = [
  "The renter must hold a valid driving licence for the full rental period.",
  "The vehicle must be returned on the agreed date, in the same condition and with the same fuel level.",
  "The renter is responsible for any traffic fines or damage caused during the rental period.",
  "Late returns are charged at the daily rental rate for each extra day.",
  "The vehicle must not be used for racing, towing or any illegal activity.",
  "AzaamCars may cancel the booking if any of these terms are broken.",
];

function Agreement() {
  const { vehicles, setAvailability } = useVehicles();
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const vehicle = vehicles.find((v) => v.id === Number(id));

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const { addBooking } = useBookings();
  const { user } = useAuth();

  if (!vehicle || !state) return <Navigate to="/cars" replace />;

  const signature = watch("signature");

  const onSubmit = async (data) => {
    // Mock for now. The backend will save the booking and signed agreement later.
    const booking = addBooking({
      userEmail: user.email,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      image: vehicle.image,
      startDate: state.startDate,
      endDate: state.endDate,
      days: state.days,
      total: state.total,
      signature: data.signature,
    });
    setAvailability(vehicle.id, false);
    toast.success("Agreement signed");
    navigate(`/confirmation/${vehicle.id}`, {
      state: { ...state, reference: booking.reference },
    });
  };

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
              Vehicle: {vehicle.name}
            </p>
            <p className="mt-1 text-sm text-gray-600">
              Period: {state.startDate.toLocaleDateString()} to{" "}
              {state.endDate.toLocaleDateString()} ({state.days} days)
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
            placeholder="Aisha Osman Ibrahim"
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
              Sign Agreement
            </span>
          </Button>
        </form>
      </div>
    </section>
  );
}

export default Agreement;
