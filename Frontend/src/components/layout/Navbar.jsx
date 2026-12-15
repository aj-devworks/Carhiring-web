import { Link } from "react-router-dom";
import { Car } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow">
      <Link
        to="/"
        className="flex items-center gap-2 text-xl font-bold text-blue-600"
      >
        <Car size={24} />
        OmarRaam
      </Link>

      <div className="flex gap-6 text-gray-700">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <Link to="/about" className="hover:text-blue-600">
          About
        </Link>
        <Link to="/contact" className="hover:text-blue-600">
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
