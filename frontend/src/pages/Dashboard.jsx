import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  Globe2,
  Info,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Settings2,
  Users,
} from "lucide-react";

import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DateSelector from "../components/DateSelector.jsx";
import DailySchedule from "../components/DailySchedule.jsx";
import BookingForm from "../components/BookingForm.jsx";
import {
  createBooking,
  deleteBooking,
  getBookings,
  updateBooking,
} from "../services/bookingService.js";
import { formatSelectedDate, todayInColombo } from "../utils/dateUtils.js";

const schedulingSteps = [
  {
    number: "01",
    title: "Choose your date",
    description: "Use the date picker to move between days and see your team's shared availability.",
    icon: CalendarDays,
    tone: "bg-indigo-50 text-indigo-700",
  },
  {
    number: "02",
    title: "Review the schedule",
    description: "Check existing interview and meeting slots before adding another appointment.",
    icon: ClipboardList,
    tone: "bg-teal-50 text-teal-700",
  },
  {
    number: "03",
    title: "Book with confidence",
    description: "Add a title, appointment type, and time. Overlapping bookings are prevented.",
    icon: ShieldCheck,
    tone: "bg-amber-50 text-amber-700",
  },
];

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const requestedView = searchParams.get("view") || "overview";
  const allowedViews = ["overview", "book", "interviews", "meetings", "calendar", "workspace", "settings"];
  const activeView = allowedViews.includes(requestedView) ? requestedView : "overview";
  const [accountName] = useState(() => sessionStorage.getItem("recruiterAccountName") || "");
  const [accountEmail] = useState(() => sessionStorage.getItem("recruiterAccountEmail") || "");
  const [selectedDate, setSelectedDate] = useState(todayInColombo);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState("success");

  const loadBookings = async () => {
    setLoading(true);

    try {
      const data = await getBookings();
      setBookings(Array.isArray(data) ? data : []);
      return true;
    } catch (error) {
      console.error("Error loading bookings:", error);
      setBookings([]);
      setNotice("Could not load bookings. Please check the backend connection.");
      setNoticeType("error");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setNotice("");
    loadBookings();
  }, []);

  const submitBooking = async (booking) => {
    try {
      if (editingBooking) {
        await updateBooking(editingBooking.id, booking);
      } else {
        await createBooking(booking);
      }
      const loaded = await loadBookings();

      if (loaded) {
        setNotice(editingBooking ? "Booking updated successfully!" : "Booking created successfully!");
        setNoticeType("success");
      }
    } catch (error) {
      console.error(editingBooking ? "Error updating booking:" : "Error creating booking:", error);
      setNotice(
        error?.response?.data?.message ||
          error?.message ||
          `Unable to ${editingBooking ? "update" : "create"} booking. Please try again.`,
      );
      setNoticeType("error");
      throw error;
    }
  };

  const handleEditBooking = (booking) => {
    setEditingBooking(booking);
    setFormOpen(true);
  };

  const closeBookingForm = () => {
    setFormOpen(false);
    setEditingBooking(null);
  };

  const handleDeleteBooking = async (booking) => {
    if (!window.confirm(`Delete "${booking.title}"? This cannot be undone.`)) {
      return;
    }

    setNotice("");
    try {
      await deleteBooking(booking.id);
      const loaded = await loadBookings();
      if (loaded) {
        setNotice("Booking deleted successfully.");
        setNoticeType("success");
      }
    } catch (error) {
      console.error("Error deleting booking:", error);
      setNotice(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to delete booking. Please try again.",
      );
      setNoticeType("error");
    }
  };

  const handleRefresh = () => {
    setNotice("");
    loadBookings();
  };

  const todayDisplay = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Colombo",
  }).format(new Date());

  const totalBookings = bookings.length;
  const interviewCount = bookings.filter((booking) => booking.type === "INTERVIEW").length;
  const meetingCount = bookings.filter((booking) => booking.type === "MEETING").length;
  const selectedDayBookings = bookings.filter((booking) => booking.bookingDate === selectedDate);
  const isToday = selectedDate === todayInColombo;
  const showOverview = activeView === "overview" || activeView === "book";
  const visibleBookings = activeView === "interviews"
    ? selectedDayBookings.filter((booking) => booking.type === "INTERVIEW")
    : activeView === "meetings"
      ? selectedDayBookings.filter((booking) => booking.type === "MEETING")
      : selectedDayBookings;
  const scheduleTitle = {
    interviews: "Interviews",
    meetings: "Meetings",
    calendar: "Calendar",
  }[activeView] || "Daily schedule";
  const emptySchedule = activeView === "interviews"
    ? { title: "No interviews scheduled", message: "There are no interviews booked for this date." }
    : activeView === "meetings"
      ? { title: "No meetings scheduled", message: "There are no meetings booked for this date." }
      : {};

  useEffect(() => {
    setEditingBooking(null);
    setFormOpen(activeView === "book");
  }, [activeView]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      <Sidebar
        activeView={activeView}
        accountName={accountName}
        accountEmail={accountEmail}
        onBookSlot={() => setFormOpen(true)}
      />
      <div className="min-w-0 flex-1">
        <Navbar today={todayDisplay} accountName={accountName} accountEmail={accountEmail} />

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        {showOverview && (
        <section className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 px-6 py-8 text-white shadow-xl shadow-indigo-950/10 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
          <div className="pointer-events-none absolute -right-20 -top-32 -z-10 size-96 rounded-full bg-indigo-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-1/3 -z-10 size-80 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-100">
                <Sparkles size={14} />
                Recruiter workspace
              </span>
              <h1 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Make room for great conversations.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100/85 sm:text-base">
                Keep interviews and team meetings in sync with one shared schedule.
                Find a time, reserve a slot, and keep your hiring day moving.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 text-sm font-extrabold text-slate-950 shadow-lg shadow-teal-950/20 transition hover:bg-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  onClick={() => setFormOpen(true)}
                >
                  <Plus size={18} />
                  Create a booking
                  <ArrowRight size={16} />
                </button>
                <a
                  className="inline-flex h-12 items-center gap-2 rounded-xl px-4 text-sm font-bold text-white/90 transition hover:bg-white/10 hover:text-white"
                  href="#daily-schedule"
                >
                  View today&apos;s schedule
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>

            <div className="hidden w-full max-w-xs shrink-0 rounded-3xl border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-md lg:block">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-indigo-100/75">YOUR SHARED CALENDAR</p>
                  <p className="mt-1 text-lg font-bold">One team, in sync</p>
                </div>
                <span className="grid size-11 place-items-center rounded-2xl bg-teal-300/15 text-teal-200">
                  <CalendarCheck size={22} />
                </span>
              </div>
              <div className="my-5 h-px bg-white/10" />
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-white">
                  <Clock3 size={18} />
                </span>
                <div>
                  <p className="text-sm font-bold">Colombo time</p>
                  <p className="mt-0.5 text-xs text-indigo-100/70">All appointments use GMT +5:30</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-teal-200">
                <span className="size-2 rounded-full bg-teal-300" />
                Ready when your team is
              </div>
            </div>
          </div>
        </section>
        )}

        {showOverview && (
        <section aria-label="Schedule summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total bookings",
              value: loading ? "…" : totalBookings,
              detail: "Across all dates",
              icon: CalendarDays,
              iconStyle: "bg-indigo-50 text-indigo-700",
            },
            {
              label: "Interviews",
              value: loading ? "…" : interviewCount,
              detail: "Across all dates",
              icon: Users,
              iconStyle: "bg-violet-50 text-violet-700",
            },
            {
              label: "Meetings",
              value: loading ? "…" : meetingCount,
              detail: "Across all dates",
              icon: ClipboardList,
              iconStyle: "bg-teal-50 text-teal-700",
            },
            {
              label: "Schedule date",
              value: isToday ? "Today" : "Selected",
              detail: formatSelectedDate(selectedDate),
              icon: Clock3,
              iconStyle: "bg-amber-50 text-amber-700",
            },
          ].map(({ label, value, detail, icon: Icon, iconStyle }) => (
            <article key={label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500">{label}</p>
                  <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-400">{detail}</p>
                </div>
                <span className={`grid size-11 place-items-center rounded-2xl ${iconStyle}`}>
                  <Icon size={20} />
                </span>
              </div>
            </article>
          ))}
        </section>
        )}

        {notice && (
          <div
            role="status"
            className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${
              noticeType === "success"
                ? "border-teal-100 bg-teal-50 text-teal-800"
                : "border-rose-100 bg-rose-50 text-rose-700"
            }`}
          >
            {noticeType === "success" ? <CheckCircle2 size={19} className="mt-0.5 shrink-0" /> : <Info size={19} className="mt-0.5 shrink-0" />}
            <span>{notice}</span>
          </div>
        )}

        {!["workspace", "settings"].includes(activeView) && (
        <section id="daily-schedule" className="grid scroll-mt-24 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50">
            <div className="flex flex-col gap-5 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-600">{activeView === "overview" ? "Your daily overview" : "Recruiter schedule"}</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">{scheduleTitle}</h2>
                <p className="mt-1 text-sm text-slate-500">{formatSelectedDate(selectedDate)}</p>
              </div>
              <DateSelector selectedDate={selectedDate} onChange={setSelectedDate} />
            </div>

            <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Appointments</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {activeView === "interviews"
                    ? "Interviews booked for this date."
                    : activeView === "meetings"
                      ? "Meetings booked for this date."
                      : "A shared view of the day's interviews and meetings."}
                </p>
              </div>
              <button
                type="button"
                className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-700 disabled:cursor-wait disabled:opacity-60 sm:self-auto"
                onClick={handleRefresh}
                disabled={loading}
              >
                <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
                Refresh schedule
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <DailySchedule
                bookings={visibleBookings}
                loading={loading}
                emptyTitle={emptySchedule.title}
                emptyMessage={emptySchedule.message}
                onEdit={handleEditBooking}
                onDelete={handleDeleteBooking}
              />
            </div>
            <div className="flex items-center gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-4 text-xs text-slate-500 sm:px-7">
              <ShieldCheck size={15} className="shrink-0 text-teal-600" />
              <span>Bookings are shared with your team. Overlapping time slots are not allowed.</span>
            </div>
          </div>

          <aside className="space-y-5">
            <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 to-indigo-950 p-6 text-white shadow-lg shadow-indigo-900/10">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-teal-200">
                <CalendarCheck size={23} />
              </span>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-200">Quick action</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight">Make time for what matters.</h2>
              <p className="mt-2 text-sm leading-6 text-indigo-100/80">
                Reserve an interview or bring your team together with a few details.
              </p>
              <button
                type="button"
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-300 px-4 text-sm font-extrabold text-slate-950 transition hover:bg-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                onClick={() => setFormOpen(true)}
              >
                <Plus size={18} />
                New booking
                <ArrowRight size={16} />
              </button>
            </section>

            <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900">Selected day</h3>
                <span className="grid size-9 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                  <CalendarDays size={17} />
                </span>
              </div>
              <dl className="mt-5 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Date</dt>
                  <dd className="text-right text-xs font-bold text-slate-800">{formatSelectedDate(selectedDate)}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Appointments</dt>
                  <dd className="text-right text-xs font-bold text-slate-800">{loading ? "Loading…" : selectedDayBookings.length}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Time zone</dt>
                  <dd className="text-right text-xs font-bold text-slate-800">Asia / Colombo</dd>
                </div>
              </dl>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-800">
                <span className="size-2 rounded-full bg-teal-500" />
                {loading ? "Updating schedule" : "Schedule is up to date"}
              </div>
            </section>

            <section className="rounded-3xl border border-amber-100 bg-amber-50/70 p-5">
              <div className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
                  <Info size={17} />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">A quick reminder</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Check the selected date and existing time slots before creating a booking.
                  </p>
                </div>
              </div>
            </section>
          </aside>
        </section>
        )}

        {activeView === "workspace" && (
          <section className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Team space</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Workspace</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Recruiters share one schedule so interviews and meetings stay coordinated.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="grid size-11 place-items-center rounded-2xl bg-indigo-50 text-indigo-700"><Users size={20} /></span>
                <h2 className="mt-5 text-lg font-extrabold text-slate-900">Shared recruiter calendar</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">Bookings are visible in the same team schedule rather than isolated per account.</p>
                <p className="mt-4 text-sm font-bold text-indigo-700">{loading ? "Loading…" : `${selectedDayBookings.length} booking${selectedDayBookings.length === 1 ? "" : "s"} on ${formatSelectedDate(selectedDate)}`}</p>
              </article>
              <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="grid size-11 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Globe2 size={20} /></span>
                <h2 className="mt-5 text-lg font-extrabold text-slate-900">Colombo time zone</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">Every date and time in this workspace follows Asia/Colombo (GMT +5:30).</p>
                <Link to="/dashboard?view=calendar" className="mt-4 inline-flex text-sm font-bold text-indigo-700 hover:text-indigo-900">Open the calendar</Link>
              </article>
            </div>
          </section>
        )}

        {activeView === "settings" && (
          <section className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Preferences</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Settings</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Review how your recruiter workspace handles dates and account details.</p>
            </div>
            <div className="max-w-3xl divide-y divide-slate-100 rounded-3xl border border-slate-200 bg-white px-6 shadow-sm">
              <div className="flex items-start gap-4 py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700"><Globe2 size={19} /></span>
                <div className="flex-1">
                  <h2 className="text-sm font-extrabold text-slate-900">Schedule time zone</h2>
                  <p className="mt-1 text-sm text-slate-500">Asia/Colombo (GMT +5:30)</p>
                </div>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">Fixed</span>
              </div>
              <div className="flex items-start gap-4 py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700"><ShieldCheck size={19} /></span>
                <div className="flex-1">
                  <h2 className="text-sm font-extrabold text-slate-900">Booking conflicts</h2>
                  <p className="mt-1 text-sm text-slate-500">Overlapping bookings are rejected by the server before they are saved.</p>
                </div>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">Protected</span>
              </div>
              <div className="flex items-start gap-4 py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700"><Settings2 size={19} /></span>
                <div className="flex-1">
                  <h2 className="text-sm font-extrabold text-slate-900">Account details</h2>
                  <p className="mt-1 text-sm text-slate-500">Update your recruiter name and email from your profile.</p>
                </div>
                <Link to="/profile" className="text-sm font-bold text-indigo-700 hover:text-indigo-900">Open profile</Link>
              </div>
            </div>
          </section>
        )}

        {showOverview && (
        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40 sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700">A smoother hiring day</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              From open slot to great conversation.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Keep your team coordinated with a simple rhythm: plan the date, review availability, then confirm the appointment.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {schedulingSteps.map(({ number, title, description, icon: Icon, tone }) => (
              <article key={number} className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 transition hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50">
                <div className="flex items-center justify-between">
                  <span className={`grid size-11 place-items-center rounded-2xl ${tone}`}>
                    <Icon size={20} />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-slate-300">{number}</span>
                </div>
                <h3 className="mt-5 text-base font-extrabold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </section>
        )}

        {showOverview && (
        <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-700">
                <ShieldCheck size={21} />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-600">Good to know</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900">Built for a coordinated team</h2>
              </div>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-slate-800">One shared calendar</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">Everyone works from the same daily schedule, making it easier to coordinate interviews and discussions.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">No overlapping slots</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">The booking service checks existing appointments so two events cannot claim the same time.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Local time, clearly</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">All dates and times follow Asia/Colombo, keeping the team aligned on the same clock.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Back-to-back is welcome</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">Appointments can be scheduled one after another without leaving an unnecessary gap.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-sm sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-teal-300/15 text-teal-200">
                <Clock3 size={21} />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-200">Scheduling checklist</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight">Before you confirm</h2>
              </div>
            </div>
            <ul className="mt-6 space-y-4">
              {[
                "Choose the date your candidate and team agreed on.",
                "Give the booking a clear, easy-to-recognize title.",
                "Double-check the start and end times in Colombo time.",
                "Review the day once more to avoid a scheduling conflict.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-teal-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
        )}

        <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium text-slate-500">Smart Scheduling System <span className="mx-1.5 text-slate-300">•</span> A shared space for better conversations.</p>
          <a className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 transition hover:text-indigo-900" href="#daily-schedule">
            Back to schedule
            <ArrowRight size={14} />
          </a>
        </footer>
      </main>

      <BookingForm
        selectedDate={selectedDate}
        open={formOpen}
        booking={editingBooking}
        onClose={closeBookingForm}
        onSubmit={submitBooking}
      />
      </div>
    </div>
  );
}
