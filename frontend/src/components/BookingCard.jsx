import { BriefcaseBusiness, Pencil, Trash2, Users } from "lucide-react";
import { formatTime } from "../utils/dateUtils.js";

export default function BookingCard({ booking, onEdit, onDelete }) {
  const interview = booking.type === "INTERVIEW";
  return (
    <article className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60 sm:p-5">
      <div className={`grid size-12 shrink-0 place-items-center rounded-2xl ${interview ? "bg-indigo-50 text-indigo-700" : "bg-teal-50 text-teal-700"}`}>
        {interview ? <BriefcaseBusiness size={18} /> : <Users size={18} />}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-bold text-slate-800">{booking.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm">
          <span>{formatTime(booking.startTime)} – {formatTime(booking.endTime)}</span>
        </p>
      </div>
      <span className={`hidden rounded-full px-3 py-1.5 text-[11px] font-bold sm:inline-flex ${interview ? "bg-indigo-50 text-indigo-700" : "bg-teal-50 text-teal-700"}`}>
        {interview ? "Interview" : "Meeting"}
      </span>
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onEdit(booking)}
          aria-label={`Edit ${booking.title}`}
          className="grid size-9 place-items-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          <Pencil size={16} />
        </button>
        <button
          type="button"
          onClick={() => onDelete(booking)}
          aria-label={`Delete ${booking.title}`}
          className="grid size-9 place-items-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-rose-600"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}