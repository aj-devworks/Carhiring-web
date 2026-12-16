import { Link } from "react-router-dom";
import { ShieldCheck, Wallet, Clock, ArrowRight } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Reliable Vehicles",
    text: "Every vehicle in our fleet is serviced and ready for the road.",
  },
  {
    icon: Wallet,
    title: "Clear Pricing",
    text: "Simple daily rates with no hidden charges.",
  },
  {
    icon: Clock,
    title: "Fast Booking",
    text: "Choose, pay and sign online, then collect your keys.",
  },
];

function About() {
  return (
    <>
      <section className="bg-gray-900 px-6 py-24 text-center text-white">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-yellow-500">
          About Us
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">
          Car Hire, Made Simple
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
          At AzamCars, we believe renting a vehicle should be quick and
          stress-free. No queues and no paperwork pile-ups, just a smooth online
          process from booking to keys.
        </p>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
            Why Choose Us
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                  <Icon size={28} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-yellow-500 px-6 py-16 text-center">
        <h2 className="font-display text-3xl font-bold text-gray-900">
          Ready to hit the road?
        </h2>
        <Link
          to="/cars"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gray-900 px-8 py-4 font-semibold text-white transition hover:bg-gray-800"
        >
          Browse Vehicles
          <ArrowRight size={20} />
        </Link>
      </section>
    </>
  );
}

export default About;
