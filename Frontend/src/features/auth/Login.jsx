import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Car } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { getErrorMessage } from "../../api/client";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const user = await login(data.email, data.password);
      toast.success("Logged in");
      const from = location.state?.from?.pathname;
      navigate(from || (user.role === "admin" ? "/admin" : "/"));
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <section className="grid min-h-[85vh] lg:grid-cols-2">
      {/* Image side */}
      <div className="relative hidden lg:block">
        <img
          src="/photos/login.jpeg"
          alt="Rental vehicle"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        <div className="relative z-10 flex h-full flex-col justify-end p-12 text-white">
          <h2 className="font-display text-4xl font-bold leading-tight">
            Your next ride is
            <br />
            <span className="text-yellow-500">one login away.</span>
          </h2>
          <p className="mt-4 max-w-sm text-gray-200">
            Pick a vehicle, pay online, sign your agreement and collect your
            keys.
          </p>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center lg:text-left">
            <Car size={32} className="mx-auto text-yellow-500 lg:mx-0" />
            <h1 className="mt-3 font-display text-3xl font-bold text-gray-900">
              Welcome Back
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Log in to rent your next ride.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-5 rounded-2xl bg-white p-8 shadow-lg"
          >
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register("email", { required: "Email is required" })}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "At least 6 characters" },
              })}
            />

            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-sm text-yellow-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Logging in..." : "Log In"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-yellow-600 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;
