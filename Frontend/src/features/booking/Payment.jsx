import {
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Smartphone } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useVehicles } from "../../hooks/useVehicles";
function Payment() {
  const { vehicles } = useVehicles();
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const vehicle = vehicles.find((v) => v.id === Number(id));

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // If someone opens this page directly, send them back to start
  if (!vehicle || !state) return <Navigate to="/cars" replace />;

  const { startDate, endDate, days, total } = state;

  const onSubmit = async (data) => {
    // Mock M-Pesa prompt. We'll connect the real API later.
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    toast.success("Payment received (mock)");
    navigate(`/agreement/${vehicle.id}`, { state });
  };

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
              placeholder="07XXXXXXXX"
              error={errors.phone?.message}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^(07|01)\d{8}$/,
                  message: "Enter a valid number, e.g. 0712345678",
                },
              })}
            />

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting
                ? "Waiting for payment..."
                : `Pay KES ${total.toLocaleString()}`}
            </Button>
          </form>

          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-900">
              {vehicle.name}
            </h2>
            <div className="mt-4 space-y-2 text-sm text-gray-600">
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
              <span>Total</span>
              <span>KES {total.toLocaleString()}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Payment;
