import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { KeyRound, ArrowLeft } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

function Forget() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // Mock for now. The backend will email the reset link later.
    console.log(data);
    toast.success("If that email exists, a reset link has been sent.");
    reset();
  };

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="text-center">
          <KeyRound size={32} className="mx-auto text-yellow-500" />
          <h1 className="mt-3 font-display text-3xl font-bold text-gray-900">
            Forgot Password?
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Enter your email and we'll send you a reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email", { required: "Email is required" })}
          />

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Sending..." : "Send Reset Link"}
          </Button>
        </form>

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-yellow-600"
        >
          <ArrowLeft size={16} />
          Back to login
        </Link>
      </div>
    </section>
  );
}

export default Forget;
