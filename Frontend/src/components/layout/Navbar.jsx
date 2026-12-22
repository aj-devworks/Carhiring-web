import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Car, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/bikes", label: "Bikes" },
  { to: "/group-cars", label: "Group" },
  { to: "/tourist", label: "Tourist" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const clientLinks = [{ to: "/my-bookings", label: "My Bookings" }];

const adminLinks = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/vehicles", label: "Vehicles" },
  { to: "/admin/bookings", label: "Bookings" },
];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const isAdmin = user?.role === "admin";

  // Admins only see their own pages. Everyone else sees the public site.
  const allLinks = isAdmin
    ? adminLinks
    : user?.role === "client"
      ? [...publicLinks, ...clientLinks]
      : publicLinks;

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition hover:text-yellow-500 ${
      isActive ? "text-yellow-500" : "text-gray-700"
    }`;

  return (
    <header className="bg-white shadow">
      <nav className="flex items-center justify-between px-6 py-4">
        <Link
          to={isAdmin ? "/admin" : "/"}
          className="flex items-center gap-2 text-xl font-bold text-gray-900"
        >
          <Car size={24} className="text-yellow-500" />
          OmarRaam
          {isAdmin && (
            <span className="rounded-full bg-gray-900 px-2 py-0.5 text-xs font-semibold text-yellow-500">
              Admin
            </span>
          )}
        </Link>

        {/* Desktop links */}
        <div className="hidden gap-6 md:flex">
          {allLinks.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Desktop auth */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-gray-600">{user.email}</span>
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

        {/* Hamburger */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="text-gray-900 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="space-y-1 border-t px-6 py-4 md:hidden">
          {allLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-yellow-50 text-yellow-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          <div className="mt-3 border-t pt-3">
            {user ? (
              <button
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gray-900 px-5 py-2 text-sm font-semibold text-white"
              >
                <LogOut size={16} />
                Log Out
              </button>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-gray-300 px-5 py-2 text-center text-sm font-semibold text-gray-700"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-yellow-500 px-5 py-2 text-center text-sm font-semibold text-gray-900"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
