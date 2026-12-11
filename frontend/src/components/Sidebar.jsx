import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CalendarPlus,
  LayoutDashboard,
  Settings2,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const navigationItems = [
  { view: "overview", label: "Overview", icon: LayoutDashboard },
  { view: "book", label: "Book a Slot", icon: CalendarPlus },
  { view: "interviews", label: "Interviews", icon: BriefcaseBusiness },
  { view: "meetings", label: "Meetings", icon: UsersRound },
  { view: "calendar", label: "Calendar", icon: CalendarDays },
  { view: "workspace", label: "Workspace", icon: Building2 },
  { view: "settings", label: "Settings", icon: Settings2 },
];

export default function Sidebar({
  activeView,
  accountName,
  accountEmail,
  onBookSlot,
}) {
  const initials = accountName?.trim()?.charAt(0)?.toUpperCase();

  return (
    <aside className="z-20 flex w-full shrink-0 flex-col border-b border-slate-200 bg-white px-3 py-4 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
      <Link
        to="/dashboard?view=overview"
        className="mb-4 flex shrink-0 items-center gap-3 rounded-xl px-2 py-2 text-slate-900 no-underline lg:mb-8"
      >
        <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
          <CalendarDays size={21} />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-extrabold tracking-tight">Recruiter Portal</span>
          <span className="block text-[11px] font-medium text-slate-500">Shared team schedule</span>
        </span>
      </Link>

      <p className="hidden px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 lg:block">
        Workspace
      </p>
      <nav aria-label="Main navigation" className="flex gap-1 overflow-x-auto lg:flex-1 lg:flex-col lg:overflow-visible">
        {navigationItems.map(({ view, label, icon: Icon }) => {
          const isActive = activeView === view;
          return (
            <Link
              key={view}
              to={`/dashboard?view=${view}`}
              onClick={view === "book" ? onBookSlot : undefined}
              aria-current={isActive ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold no-underline transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:w-full ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <Link
        to="/profile"
        aria-current={activeView === "profile" ? "page" : undefined}
        className={`mt-3 flex shrink-0 items-center gap-3 rounded-xl border-t border-slate-100 px-2 py-4 text-left no-underline transition lg:mt-auto ${
          activeView === "profile" ? "bg-indigo-50" : "hover:bg-slate-50"
        }`}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-600 text-sm font-extrabold text-white">
          {initials || <UserRound size={18} />}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-slate-800">{accountName || "Recruiter"}</span>
          <span className="block truncate text-xs text-slate-500">{accountEmail || "View profile"}</span>
        </span>
        <UserRound size={17} className="ml-auto shrink-0 text-slate-400" />
      </Link>
    </aside>
  );
}
