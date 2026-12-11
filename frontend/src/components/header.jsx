
import {
  CalendarDays,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";



export default function Header() {

      const [mobileMenu, setMobileMenu] = useState(false);

    const closeMobileMenu = () => {
    setMobileMenu(false);
  };

   const toggleMobileMenu = () => {
    setMobileMenu((previous) => !previous);
  };


    return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link to="/" className="flex items-center gap-3" onClick={closeMobileMenu}>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <CalendarDays size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                    Smart Scheduling System
 
              </h1>
             
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#home" className="font-semibold text-indigo-600">
              Home
            </a>

            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
              Features
            </a>

            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
              About Us
            </a>
          </nav>

          {/* LOGIN AND SIGNUP */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
            >
              Sign Up
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={toggleMobileMenu}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        {mobileMenu && (
          <div className="border-t border-slate-100 bg-white p-5 md:hidden">
            <nav className="flex flex-col gap-4">

              <a href="#home" onClick={closeMobileMenu}>
                Home
              </a>

              <a href="#features" onClick={closeMobileMenu}>
                Features
              </a>

              <a href="#about" onClick={closeMobileMenu}>
                About Us
              </a>

              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="rounded-lg border border-slate-200 px-4 py-3 text-center font-semibold"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={closeMobileMenu}
                className="rounded-lg bg-indigo-600 px-4 py-3 text-center font-semibold text-white"
              >
                Sign Up
              </Link>

            </nav>
          </div>
        )}
      </header>
    )
}