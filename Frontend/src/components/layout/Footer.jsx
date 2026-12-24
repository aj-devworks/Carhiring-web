import { Link } from "react-router-dom";
import { Car, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/bikes", label: "Bikes" },
  { to: "/group-cars", label: "Group" },
  { to: "/tourist", label: "Tourist" },
];

const company = [
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
  { to: "/login", label: "Log In" },
  { to: "/signup", label: "Sign Up" },
];

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500 text-gray-900">
              <Car size={20} />
            </span>
            <span className="font-display text-xl font-bold text-white">
              Azam<span className="text-yellow-500">Cars</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Rent a vehicle online. Pick your ride, pay with M-Pesa, sign your
            agreement and collect your keys.
          </p>
        </div>

        {/* Vehicles */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Vehicles
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="transition hover:text-yellow-500">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {company.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="transition hover:text-yellow-500">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-yellow-500" />
              Nairobi, Kenya
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-yellow-500" />
              +254 759392343
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-yellow-500" />
              azamtravel23@gmail.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} AzamCars. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-yellow-500" />
            Secure payments with M-Pesa
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
