import { Link } from "react-router-dom";
import {
  ArrowRight,
  Car,
  CreditCard,
  FileSignature,
  KeyRound,
} from "lucide-react";
import VehicleCard from "../features/vehicles/VehicleCard";
import { useVehicles } from "../hooks/useVehicles";
import { Helmet } from "react-helmet-async";
const steps = [
  {
    icon: Car,
    title: "Choose a Vehicle",
    text: "Browse our fleet and pick the ride that fits your trip.",
  },
  {
    icon: CreditCard,
    title: "Pay Online",
    text: "Pay all the required payments securely from anywhere.",
  },
  {
    icon: FileSignature,
    title: "Sign Agreement",
    text: "Read and sign your rental agreement online.",
  },
  {
    icon: KeyRound,
    title: "Get Your Keys",
    text: "Collect your keys and hit the road.",
  },
];

function LandingPage() {
  const { vehicles } = useVehicles();
  return (
    <>
      {/* Hero */}
      <Helmet>
        <title>Car Rental Nairobi | Affordable Vehicle Hire</title>
        <meta
          name="description"
          content="Book affordable rental cars in Nairobi. Find reliable vehicles for business, travel and leisure."
        />
      </Helmet>
      <section className="relative h-[90vh] w-full overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-yellow-500">
            Premium Car Hire
          </p>

          <h1 className="font-display text-5xl font-extrabold leading-tight md:text-7xl">
            Car Rental Nairobi
            <br />
            <span className="text-blue-600">Azam</span>
            <span className="text-yellow-700">Cars</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-200 md:text-xl font-bold">
            Pick your vehicle, pay securely online, sign your agreement and
            collect your keys. It's that simple.
          </p>

          <Link
            to="/cars"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-yellow-500 px-8 py-4 font-semibold text-gray-900 shadow-lg transition hover:scale-105 hover:bg-yellow-400"
          >
            Browse Vehicles
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-gray-600">
            Four simple steps to get on the road.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                  <Icon size={28} />
                </div>
                <p className="mt-4 text-sm font-semibold text-yellow-600">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured vehicles */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
              Featured Vehicles
            </h2>
            <p className="mt-3 text-gray-600">
              Hand-picked rides ready for your next trip.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.slice(0, 3).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 font-semibold text-yellow-600 hover:text-yellow-500"
            >
              View all vehicles
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default LandingPage;
