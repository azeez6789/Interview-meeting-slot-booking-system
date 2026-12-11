
import {
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
 
} from "lucide-react";


import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
<footer className="w-full min-h-[400px] bg-gradient-to-b from-indigo-950 via-indigo-900 to-indigo-950 text-slate-300">
      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid grid-cols-1 gap-60 md:grid-cols-2 lg:grid-cols-4">

          {/* COMPANY INFORMATION */}
          <div>
            <Link to="/" className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <CalendarDays size={25} />
              </div>

              <span className="text-2xl font-bold text-white">
                Slot<span className="text-indigo-400">Book</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-slate-400">
                SlotBook is a global scheduling platform that simplifies appointment 
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="transition hover:text-indigo-400">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/login" className="transition hover:text-indigo-400">
                  Login
                </Link>
              </li>

              <li>
                <Link to="/signup" className="transition hover:text-indigo-400">
                  Sign Up
                </Link>
              </li>

              <li>
                <a href="/#features" className="transition hover:text-indigo-400">
                  Features
                </a>
              </li>

              <li>
                <a href="/#about" className="transition hover:text-indigo-400">
                  About Us
                </a>
              </li>
            </ul>
          </div>

         
          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm">

              <li className="flex items-center gap-3">
                <Mail size={18} className="text-indigo-400" />
                <a
                  href="mailto:support@slotbook.com"
                  className="transition hover:text-indigo-400"
                >
                  support@slotbook.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="text-indigo-400" />
                <span>Contact Support</span>
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-indigo-400" />
                <span>Sri Lanka</span>
              </li>

            </ul>

            {/* SOCIAL LINKS */}
            
          </div>

        </div>

    

        {/* COPYRIGHT */}
        <div className="mt-10 border-t border-slate-400 pt-5 text-center">
          <p className="text-sm text-slate-100">
            © {currentYear} SlotBook. All rights reserved.
          </p>

          <p className="mt-2 text-xs text-slate-100">
            Designed to make scheduling simple and efficient.
          </p>
        </div>

      </div>
    </footer>
  );
}
