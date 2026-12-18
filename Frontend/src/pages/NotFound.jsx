import { Link } from "react-router-dom";
import { Car, ArrowLeft } from "lucide-react";

function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <Car size={56} className="text-yellow-500" />
      <h1 className="mt-4 font-display text-6xl font-bold text-gray-900">
        404
      </h1>
      <p className="mt-3 text-lg text-gray-600">
        Looks like this road doesn't lead anywhere.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-yellow-500 px-8 py-3 font-semibold text-gray-900 hover:bg-yellow-400"
      >
        <ArrowLeft size={18} />
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
