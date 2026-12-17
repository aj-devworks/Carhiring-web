import { Link, NavLink } from "react-router-dom";
import { Car } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/bikes", label: "Bikes" },
  { to: "/group-cars", label: "Group" },
  { to: "/tourist", label: "Tourist" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow">
      <Link
        to="/"
        className="flex items-center gap-2 text-xl font-bold text-gray-900"
      >
        <Car size={24} className="text-yellow-800" />
        <span className="text-blue-800">
          AZ<span className="text-yellow-600 text-bold">C</span>
        </span>
      </Link>

      <div className="hidden gap-5 md:flex">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `text-sm font-medium transition hover:text-yellow-500 ${
                isActive ? "text-yellow-500" : "text-gray-700"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="text-sm font-medium text-gray-700 hover:text-yellow-500"
        >
          Log In
        </Link>
        <Link
          to="/signup"
          className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-gray-900 hover:bg-yellow-400"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
