import { Car } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-900 px-6 py-8 text-gray-300">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2 text-lg font-bold text-white">
          <Car size={24} className="text-yellow-800" />
          <span className="text-blue-500">
            O<span className="text-yellow-600 text-bold">R</span>
          </span>
        </div>
        <p className="text-sm">
          © {new Date().getFullYear()} OmarRaam. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
