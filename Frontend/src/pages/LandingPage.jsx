import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="text-4xl font-bold md:text-6xl">
          Rent Your Ride with <span className="text-yellow-500">OmarRaam</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-gray-200">
          Choose a vehicle, pay online, sign your agreement and pick up your
          keys.
        </p>
        <Link
          to="/cars"
          className="mt-8 rounded-lg bg-yellow-500 px-8 py-3 font-semibold text-gray-900 hover:bg-yellow-400"
        >
          Browse Vehicles
        </Link>
      </div>
    </section>
  );
}

export default LandingPage;
