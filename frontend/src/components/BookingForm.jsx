import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = (date) => ({
  title: "",
  type: "INTERVIEW",
  bookingDate: date,
  startTime: "",
  endTime: "",
});

export default function BookingForm({ selectedDate, open, booking, onClose, onSubmit }) {
  const [form, setForm] = useState(initialForm(selectedDate));
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(booking ? {
        title: booking.title,
        type: booking.type,
        bookingDate: booking.bookingDate,
        startTime: booking.startTime.slice(0, 5),
        endTime: booking.endTime.slice(0, 5),
      } : initialForm(selectedDate));
      setError("");
    }
  }, [open, selectedDate, booking]);

  if (!open) return null;

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.type || !form.bookingDate || !form.startTime || !form.endTime) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.title.trim().length > 255) {
      setError("Booking title must not exceed 255 characters.");
      return;
    }
    if (form.endTime <= form.startTime) {
      setError("End time must be later than start time.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await onSubmit(form);
      onClose();
    } catch (submitError) {
      setError(submitError?.response?.data?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-30 grid place-items-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl shadow-slate-950/20" role="dialog" aria-modal="true" aria-labelledby="booking-form-title">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-600">Schedule a slot</p>
            <h2 id="booking-form-title" className="mt-1 text-xl font-extrabold tracking-tight text-slate-900">
              {booking ? "Edit booking" : "Create new booking"}
            </h2>
          </div>
          <button type="button" className="grid size-10 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <form className="grid gap-5 p-6" onSubmit={submit}>
          {error && <div className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Booking title
            <input className="h-12 rounded-xl border border-slate-200 px-4 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" type="text" value={form.title} onChange={(event) => update("title", event.target.value)} placeholder="Technical Interview" maxLength={255} required />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Booking type
            <select className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-normal text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" value={form.type} onChange={(event) => update("type", event.target.value)}>
              <option value="INTERVIEW">Interview</option>
              <option value="MEETING">Meeting</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Date
            <input className="h-12 rounded-xl border border-slate-200 px-4 text-sm font-normal text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" type="date" value={form.bookingDate} onChange={(event) => update("bookingDate", event.target.value)} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              Start time
              <input className="h-12 rounded-xl border border-slate-200 px-4 text-sm font-normal text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" type="time" value={form.startTime} onChange={(event) => update("startTime", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              End time
              <input className="h-12 rounded-xl border border-slate-200 px-4 text-sm font-normal text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" type="time" value={form.endTime} onChange={(event) => update("endTime", event.target.value)} />
            </label>
          </div>
          <button className="mt-1 flex h-12 items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60" type="submit" disabled={submitting}>
            {submitting ? (booking ? "Saving..." : "Creating...") : (booking ? "Save Changes" : "Create Booking")}
          </button>
        </form>
      </div>
    </div>
  );
}