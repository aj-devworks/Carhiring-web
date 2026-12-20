import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Car } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import client, { getErrorMessage } from "../../api/client";

function Signup() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await client.post("/auth/signup", {
        full_name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });
      toast.success("Account created. Please log in.");
      navigate("/login");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <section className="grid min-h-[85vh] lg:grid-cols-2">
      {/* Image side */}
      <div className="relative hidden lg:block">
        <img
          src="/photos/signUp.jpeg"
          alt="Rental vehicle"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        <div className="relative z-10 flex h-full flex-col justify-end p-12 text-white">
          <h2 className="font-display text-4xl font-bold leading-tight">
            Join OmarRaam and
            <br />
            <span className="text-yellow-500">hit the road today.</span>
          </h2>
          <p className="mt-4 max-w-sm text-gray-200">
            Create your account in a minute and book your first ride online.
          </p>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center lg:text-left">
            <Car size={32} className="mx-auto text-yellow-500 lg:mx-0" />
            <h1 className="mt-3 font-display text-3xl font-bold text-gray-900">
              Create Account
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Sign up to start renting with OmarRaam.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-5 rounded-2xl bg-white p-8 shadow-lg"
          >
            <Input
              label="Full Name"
              placeholder="John Doe"
              error={errors.name?.message}
              {...register("name", { required: "Full name is required" })}
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register("email", { required: "Email is required" })}
            />

            <Input
              label="Phone Number"
              type="tel"
              placeholder="0712345678"
              error={errors.phone?.message}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^(07|01)\d{8}$/,
                  message: "Enter a valid number, e.g. 0712345678",
                },
              })}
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

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
            />

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Creating account..." : "Sign Up"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-yellow-600 hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Signup;
