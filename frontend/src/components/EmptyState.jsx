import { CalendarX2 } from "lucide-react";

export default function EmptyState({ title = "A clear day ahead", message }) {
  return (
    <div className="grid min-h-72 place-content-center justify-items-center px-6 text-center">
      <span className="grid size-16 place-items-center rounded-3xl bg-indigo-50 text-indigo-600">
        <CalendarX2 size={30} />
      </span>
      <h3 className="mt-5 text-base font-bold text-slate-800">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {message || "No bookings yet for this date. Add an interview or team meeting when you are ready."}
      </p>
    </div>
  );
}