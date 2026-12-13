import BookingCard from "./BookingCard.jsx";
import EmptyState from "./EmptyState.jsx";

export default function DailySchedule({
  bookings,
  loading,
  emptyTitle,
  emptyMessage,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="grid min-h-72 place-content-center justify-items-center gap-3 text-sm font-medium text-slate-500">
        <span className="size-8 animate-spin rounded-full border-2 border-indigo-100 border-t-indigo-600" />
        Loading your schedule...
      </div>
    );
  }

  if (!bookings.length) {
    return <EmptyState title={emptyTitle} message={emptyMessage} />;
  }

  return (
    <div className="grid gap-3">
      {bookings.map((booking) => (
        <BookingCard
          key={booking.id}
          booking={booking}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}