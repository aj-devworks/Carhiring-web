import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Phone, Mail, MapPin } from "lucide-react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const info = [
  { icon: Phone, label: "Phone", value: "+254 794458188" },
  { icon: Mail, label: "Email", value: "@omarraamtravelagency@gmail.com" },
  { icon: MapPin, label: "Location", value: "Eastleigh,Nairobi, Kenya" },
];

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // Mock for now. We'll connect the real API later.
    console.log(data);
    toast.success("Message sent. We'll get back to you soon.");
    reset();
  };

  return (
    <>
      <section className="bg-gray-900 px-6 py-20 text-center text-white">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-yellow-500">
          Contact Us
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
          Get in Touch
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-300">
          Questions about a booking or a vehicle? Send us a message.
        </p>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div className="space-y-6">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{label}</p>
                  <p className="font-semibold text-gray-900">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-2xl bg-white p-8 shadow-lg"
          >
            <Input
              label="Your Name"
              placeholder="Ali malaq ALi"
              error={errors.name?.message}
              {...register("name", { required: "Name is required" })}
            />

            <Input
              label="Email"
              type="email"
              placeholder="alimalaq56@Gmail.com"
              error={errors.email?.message}
              {...register("email", { required: "Email is required" })}
            />

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="How can we help?"
                className={`w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 focus:ring-yellow-500 ${
                  errors.message ? "border-red-500" : "border-gray-300"
                }`}
                {...register("message", { required: "Message is required" })}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.message.message}
                </p>
              )}
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Contact;
