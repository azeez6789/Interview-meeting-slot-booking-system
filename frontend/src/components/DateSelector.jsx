import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DateSelector({ selectedDate, onChange }) {
  const shiftDate = (days) => {
    const [year, month, day] = selectedDate.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() + days);
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    onChange(value);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="grid size-11 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        onClick={() => shiftDate(-1)}
        aria-label="Previous date"
      >
        <ChevronLeft size={18} />
      </button>
      <input
        className="h-11 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
        type="date"
        value={selectedDate}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        type="button"
        className="grid size-11 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        onClick={() => shiftDate(1)}
        aria-label="Next date"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}