# Booking Flow Test Evidence

**Run:** `mvn test` from `backend/`
**Environment:** Spring Boot HTTP endpoints with an isolated H2 database
**Result:** 18 tests passed, 0 failures, 0 errors, 0 skipped

The following cases are exercised by
`backend/src/test/java/com/gamage/booking/BookingFlowIntegrationTest.java`:

| Case | Request sequence | Expected and verified result |
|---|---|---|
| Successful booking | `POST /api/bookings`, 2026-12-14, `10:00-10:30` | `201 Created`; booking title and type returned |
| Overlap rejected | Create `10:00-10:30`, then submit `10:15-10:45` on the same date | First request `201 Created`; second `409 Conflict` with `This time slot is already booked.` |
| Back-to-back allowed | Create `10:00-10:30`, then submit `10:30-11:00` | Both requests return `201 Created` |
| Invalid time rejected | Submit `11:00-10:00` | `400 Bad Request` with `End time must be later than start time.` |
| Schedule ordering | Create `11:00-11:30`, then `09:00-09:30`, then fetch the daily schedule | `GET /api/bookings?date=2026-12-14` returns `09:00` before `11:00` |

These are repeatable integration tests, not sample or mocked response examples. Run `mvn test` to replay the checks.
