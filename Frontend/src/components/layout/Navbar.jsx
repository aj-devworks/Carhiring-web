import { Link, NavLink, useNavigate } from "react-router-dom";
import { Car, LogOut } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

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
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition hover:text-yellow-500 ${
      isActive ? "text-yellow-500" : "text-gray-700"
    }`;

  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow">
      <Link
        to="/"
        className="flex items-center gap-2 text-xl font-bold text-gray-900"
      >
        <Car size={24} className="text-yellow-500" />
        OmarRaam
      </Link>

      <div className="hidden gap-4 md:flex">
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} className={navLinkClass}>
            {label}
          </NavLink>
        ))}

        {user?.role === "admin" && (
          <>
            <NavLink to="/admin/vehicles" className={navLinkClass}>
              Manage Vehicles
            </NavLink>
            <NavLink to="/admin/bookings" className={navLinkClass}>
              Bookings
            </NavLink>
          </>
        )}

        {user?.role === "client" && (
          <NavLink to="/my-bookings" className={navLinkClass}>
            My Bookings
          </NavLink>
        )}
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <span className="hidden text-sm text-gray-600 sm:inline">
              {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2 text-sm font-semibold text-white hover:bg-gray-800"
            >
              <LogOut size={16} />
              Log Out
            </button>
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
