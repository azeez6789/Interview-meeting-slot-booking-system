# Interview & Meeting Slot Booking System

A full-stack shared scheduling application for Gamage Recruiters. Recruiters can view bookings by date, create interview or meeting slots, and receive validation and conflict feedback.

## Features

- Shared daily schedule for all recruiters
- Interview and meeting booking types
- Account signup requires a 9-character password with uppercase, lowercase, and numeric characters
- Asia/Colombo wall-clock dates and times
- Required-field and end-time validation
- Backend overlap protection using a PostgreSQL pessimistic row lock
- Back-to-back bookings are allowed
- Sidebar navigation for overview, booking, interview/meeting filters, calendar, workspace, settings, and profile
- Responsive React interface

## Technologies

- React and Vite
- Tailwind CSS
- Axios and Lucide React
- Java 21
- Spring Boot 3
- Spring Data JPA
- PostgreSQL
- Maven

## Project Structure

```text
frontend/
  src/components/
  src/pages/
  src/services/
  src/utils/
backend/
  src/main/java/com/gamage/booking/
  src/main/resources/
  src/test/java/com/gamage/booking/
```

## Database Setup

Create the PostgreSQL database (the default name contains a hyphen):

```sql
CREATE DATABASE "Recruiter-Booking";
```

The backend listens on port `8081` by default. Configure database access through environment variables; never commit your database password:

```text
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/Recruiter-Booking
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=your_password
```

You can alternatively configure `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, and `PGPASSWORD`. The password has no committed default.

See the root [`.env.example`](./.env.example) for the available backend settings and optional frontend API URL. Do not put real passwords in the example file. Export backend variables in your shell or IDE run configuration; for a frontend API override, copy `VITE_API_URL` into `frontend/.env.local` (Vite does not load the repository-root env file).

## Run the Backend

Requirements: Java 21 and Maven.

```powershell
cd backend
mvn spring-boot:run
```

The API runs at `http://localhost:8081` by default. Override `SERVER_PORT` to use a different port.

## Run the Frontend

Requirements: Node.js 20 or newer.

```powershell
cd frontend
npm install
npm run dev
```

The application runs at `http://localhost:5173`. In development, Vite proxies `/api` requests to `http://localhost:8081` to avoid browser CORS errors. Set `VITE_API_URL` to the API's base URL when you want to call a different host directly.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/accounts/signup` | Create an account with a BCrypt-hashed password |
| `POST` | `/api/accounts/login` | Verify credentials and return the public account name |
| `PUT` | `/api/accounts/{accountId}` | Update account name and email after password verification |
| `GET` | `/api/bookings?date=2026-12-09` | Get sorted bookings for a date |
| `POST` | `/api/bookings` | Create a booking |

Account records cannot be listed or fetched through a GET endpoint. Signup and login use POST requests; profile updates use PUT and require the current password. After login, the dashboard displays the account name returned by the login request.

Example request:

```json
{
  "title": "Technical Interview",
  "type": "INTERVIEW",
  "bookingDate": "2026-12-09",
  "startTime": "10:00",
  "endTime": "10:30"
}
```

## Conflict Rule

Backend overlap detection uses:

```text
newStart < existingEnd AND newEnd > existingStart
```

Booking creation acquires a pessimistic write lock on the permanent `schedule_locks` row ID `1` inside a transaction, so overlap checks and saves are serialized across application instances.

## Test Cases

Run backend tests:

```powershell
cd backend
mvn test
```

The automated integration tests use an isolated H2 database and exercise a successful booking, overlap rejection (`409`), back-to-back acceptance, invalid time rejection (`400`), and start-time sorting through the HTTP endpoints. No PostgreSQL data is changed by the tests. The test source is in `backend/src/test/java/com/gamage/booking/BookingFlowIntegrationTest.java`.

Run frontend build validation:

```powershell
cd frontend
npm run build
```

Manual API checks:

1. Create `10:00-10:30` and expect `201 Created`.
2. Create `10:15-10:45` and expect `409 Conflict`.
3. Create `10:30-11:00` and expect `201 Created`.
4. Create `11:00-10:00` and expect `400 Bad Request`.

## Public Repository and Test Evidence

Public GitHub repository: [Interview-meeting-slot-booking-system](https://github.com/azeez6789/Interview-meeting-slot-booking-system)

The integration test class covers each required booking outcome and can be rerun with `mvn test`. A concise result summary is saved in [test-evidence/booking-flow.md](./test-evidence/booking-flow.md); Maven also writes detailed per-test reports under `backend/target/surefire-reports/`.