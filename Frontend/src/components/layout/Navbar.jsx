import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Car, ChevronDown, ClipboardList, LogOut, Menu, X } from "lucide-react";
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

const adminLinks = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/vehicles", label: "Vehicles" },
  { to: "/admin/bookings", label: "Bookings" },
];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const isAdmin = user?.role === "admin";
  const isClient = user?.role === "client";

  const links = isAdmin ? adminLinks : publicLinks;
  const mobileLinks = isClient
    ? [...links, { to: "/my-bookings", label: "My Bookings" }]
    : links;

  const firstName = user?.full_name?.split(" ")[0] || "Account";
  const initial = firstName.charAt(0).toUpperCase();

  // Close the user menu when clicking outside it or pressing Escape.
  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    setMobileOpen(false);
    navigate("/");
  };

  const desktopLinkClass = ({ isActive }) =>
    `border-b-2 pb-1 text-sm font-medium transition-colors ${
      isActive
        ? "border-yellow-500 text-gray-900"
        : "border-transparent text-gray-600 hover:text-gray-900"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2.5 text-sm font-medium ${
      isActive
        ? "bg-yellow-50 text-yellow-700"
        : "text-gray-700 hover:bg-gray-50"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link
          to={isAdmin ? "/admin" : "/"}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500 text-gray-900">
            <Car size={20} />
          </span>
          <span className="font-display text-xl font-bold text-gray-900">
            Azam<span className="text-yellow-500">Cars</span>
          </span>
          {isAdmin && (
            <span className="rounded-full bg-gray-900 px-2 py-0.5 text-xs font-semibold text-yellow-500">
              Admin
            </span>
          )}
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={desktopLinkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              {isClient && (
                <Link
                  to="/cars"
                  className="hidden rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-gray-900 transition hover:bg-yellow-400 lg:inline-flex"
                >
                  Book Now
                </Link>
              )}

              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="flex items-center gap-2 rounded-full border border-gray-200 py-1 pl-1 pr-3 text-sm font-medium text-gray-800 transition hover:bg-gray-50"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-500 font-semibold text-gray-900">
                    {initial}
                  </span>
                  <span className="hidden lg:inline">{firstName}</span>
                  <ChevronDown
                    size={16}
                    className={`transition ${menuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg"
                  >
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-gray-900">
                        {user.full_name}
                      </p>
                      <p className="text-xs capitalize text-gray-500">
                        {user.role}
                      </p>
                    </div>

                    {isClient && (
                      <Link
                        to="/my-bookings"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <ClipboardList size={16} />
                        My Bookings
                      </Link>
                    )}

                    <button
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={16} />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-gray-700 transition hover:text-yellow-600"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-gray-900 transition hover:bg-yellow-400"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="text-gray-900 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 px-6 py-4 md:hidden">
          {user && (
            <div className="mb-3 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 font-semibold text-gray-900">
                {initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {user.full_name}
                </p>
                <p className="text-xs capitalize text-gray-500">{user.role}</p>
              </div>
            </div>
          )}

          <div className="space-y-1">
            {mobileLinks.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={mobileLinkClass}
              >
                {label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 border-t border-gray-100 pt-4">
            {user ? (
              <button
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <LogOut size={16} />
                Log Out
              </button>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-gray-300 px-5 py-2.5 text-center text-sm font-semibold text-gray-700"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-yellow-500 px-5 py-2.5 text-center text-sm font-semibold text-gray-900"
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
