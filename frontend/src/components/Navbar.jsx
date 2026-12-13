import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  LogOut,
  Settings2,
  Sparkles,
  UserRound,
} from "lucide-react";

export default function Navbar({ today, accountName, accountEmail }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    sessionStorage.removeItem("recruiterAccountName");
    sessionStorage.removeItem("recruiterAccountEmail");
    sessionStorage.removeItem("recruiterAccountId");
    setMenuOpen(false);
    navigate("/login", {
      replace: true,
      state: { message: "You have been logged out." },
    });
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 text-slate-900 no-underline">
          <span className="grid size-10 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <CalendarDays size={21} />
          </span>
          <span>
            <span className="block text-sm font-extrabold tracking-tight">Smart Scheduling System</span>
            <span className="block text-[11px] font-medium text-slate-500">Shared team calendar</span>
          </span>
        </a>
        <div className="flex items-center gap-3">
          {today && (
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 sm:flex">
              <span className="size-2 rounded-full bg-teal-500" />
              {today}
            </div>
          )}
          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-label="Open profile menu"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
              className="flex items-center gap-2 rounded-full p-1 pr-2 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-indigo-100 bg-indigo-50 text-sm font-extrabold text-indigo-700 shadow-sm">
                {accountName?.trim()?.charAt(0)?.toUpperCase() || <UserRound size={19} />}
              </span>
              <span className="hidden max-w-28 truncate text-sm font-semibold text-slate-700 sm:block">
                {accountName || "Profile"}
              </span>
              <ChevronDown size={15} className={`hidden text-slate-400 transition sm:block ${menuOpen ? "rotate-180" : ""}`} />
            </button>

            {menuOpen && (
              <div
                role="menu"
                aria-label="Profile menu"
                className="absolute right-0 top-full z-30 mt-3 w-[min(19rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10"
              >
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-indigo-600 text-sm font-extrabold text-white shadow-sm shadow-indigo-200">
                    {accountName?.trim()?.charAt(0)?.toUpperCase() || <UserRound size={19} />}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">{accountName || "Recruiter"}</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">Recruiter account</p>
                    {accountEmail && <p className="mt-0.5 truncate text-xs text-slate-500">{accountEmail}</p>}
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <CalendarDays size={17} />
                  My dashboard
                </Link>
                <Link
                  to="/profile"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <UserRound size={17} />
                  My profile
                </Link>
                <Link
                  to="/profile#workspace-preferences"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <Sparkles size={17} />
                  Personalization
                </Link>
                <Link
                  to="/profile#account-settings"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <Settings2 size={17} />
                  Account settings
                </Link>
                <Link
                  to="/profile#profile-help"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <CircleHelp size={17} />
                  Help &amp; support
                  <ArrowUpRight size={14} className="ml-auto text-slate-400" />
                </Link>

                <div className="my-2 border-t border-slate-100" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  <LogOut size={17} />
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}