// app/components/Navbar.tsx
import { Link } from "react-router";
import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative flex items-center justify-between px-6 py-3 bg-white shadow-md">
      {/* Logo */}
      <Link
        to="/"
        className="text-xl font-bold text-blue-600"
        onClick={() => setOpen(false)}
      >
        Довіра.Про
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex gap-6">
        <Link to="/examiners" className="hover:text-blue-500">
          Поліграфологи
        </Link>
        <Link to="/services" className="hover:text-blue-500">
          Послуги
        </Link>
        <Link to="/about" className="hover:text-blue-500">
          Про нас
        </Link>
      </div>

      {/* Desktop auth */}
      <button className="hidden md:inline-flex px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
        Увійти
      </button>

      {/* Mobile hamburger */}
      <button
        className="md:hidden inline-flex items-center justify-center p-2 rounded hover:bg-gray-100"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="relative block w-6 h-4">
          <span
            className={
              "absolute left-0 right-0 h-0.5 bg-gray-800 transition-all duration-200 " +
              (open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0 rotate-0")
            }
          />
          <span
            className={
              "absolute left-0 right-0 h-0.5 bg-gray-800 transition-all duration-200 " +
              (open
                ? "top-1/2 -translate-y-1/2 opacity-0"
                : "top-1/2 -translate-y-1/2 opacity-100")
            }
          />
          <span
            className={
              "absolute left-0 right-0 h-0.5 bg-gray-800 transition-all duration-200 " +
              (open
                ? "top-1/2 -translate-y-1/2 -rotate-45"
                : "bottom-0 rotate-0")
            }
          />
        </span>
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden">
          <div className="px-6 py-4 flex flex-col gap-4">
            <Link
              to="/examiners"
              className="hover:text-blue-500"
              onClick={() => setOpen(false)}
            >
              Поліграфологи
            </Link>
            <Link
              to="/services"
              className="hover:text-blue-500"
              onClick={() => setOpen(false)}
            >
              Послуги
            </Link>
            <Link
              to="/about"
              className="hover:text-blue-500"
              onClick={() => setOpen(false)}
            >
              Про нас
            </Link>
            <button
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer text-left"
              onClick={() => setOpen(false)}
            >
              Увійти
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
