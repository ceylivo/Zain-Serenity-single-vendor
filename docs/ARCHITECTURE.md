# Application Architecture

## System overview

Zain's Serenity is a single-property Next.js application. Each installation uses one property settings record and one MongoDB database. Guest-facing pages, protected property operations, route handlers and domain models are deployed together as a Node.js application.

![Application system architecture](./assets/system-architecture.svg)

## Runtime layers

### Presentation and route composition

The Next.js App Router owns public, guest-account and admin route entries. React components provide page composition, forms, tables, charts, dialogs, theme behavior and loading/error states. Public navigation and footer are omitted from the admin route frame; protected admin pages use their own authenticated shell.

### Server route handlers

Route handlers under `src/app/api` process same-origin requests. They validate input, resolve the current NextAuth session where required, check booking ownership or admin role, access MongoDB and return deliberately shaped responses. Private and operational responses use private/no-store cache behavior where appropriate.

The client does not supply authoritative booking totals, user roles or proof of booking ownership.

### Domain helpers

`src/lib` contains reusable helpers for database connection reuse, booking input validation, price calculation, availability, property-local time, rate limiting, analytics property filtering, invoice PDF generation, email notification tracking and safe request handling.

### Persistence

Mongoose schemas in `src/models` represent users, rooms, bookings, property settings, reviews, gallery items, housekeeping tasks, enquiries, newsletter subscriptions, audit records, rate limits, analytics events, email activity, payment ledgers and booking messages.

### External services

- MongoDB stores application state.
- Configured SMTP is used by Nodemailer for transactional notifications.
- Cloudinary is used for configured media uploads.
- Google OAuth is optional.
- GA4 is optional and consent-gated.
- The application generates invoice PDFs locally; no third-party PDF service is required.

## Reservation request flow

1. The guest selects a room, stay dates, guest count and optional services.
2. The server validates the session and request shape.
3. Property settings and property-local date bounds are loaded.
4. The server acquires a short-lived atomic lease for the selected active room.
5. It validates capacity and overlapping reservations.
6. It calculates the price from current server-side room and property settings.
7. The booking is saved with a price snapshot.
8. The room lease is released in the completion path; abandoned leases are bounded by expiry.

The per-room lease and overlap check reduce concurrent booking races. They are not a complete distributed inventory ledger or a substitute for a transactional high-throughput reservation platform.

## Staff lifecycle and checkout recovery

The admin booking endpoint accepts only supported status transitions. Check-in requires an active, ready room and respects configured property-local timing. Check-out is recorded through a durable recovery-pending marker. The retry path ensures the post-checkout housekeeping task and audit records exist before clearing the marker; unique idempotency indexes prevent duplicate logical records.

![Reservation lifecycle](./assets/booking-lifecycle.svg)

## Communication flow

Booking messages are stored in `BookingMessage` and checked against the booking owner or admin role. Email notifications are sent through the shared tracked-email helper. `EmailLog` contains delivery metadata and a safe error summary; the message body remains in the conversation collection.

A saved enquiry or booking state is not rolled back merely because an SMTP notification fails.

## Analytics flow

Optional analytics is not initialized for persistence until the browser has accepted the analytics preference. The browser then creates pseudonymous visitor and tab-session IDs and submits allow-listed events. The API rejects private paths, query strings and unsafe custom properties. Analytics documents do not store raw IP addresses or account-level identity.

![Consent-aware analytics data flow](./assets/analytics-data-flow.svg)

## Deployment topology

The application uses the standard Next.js Node.js runtime on Vercel. MongoDB is external persistence; SMTP and Cloudinary are configured integrations. Optional OAuth and GA4 are enabled only when credentials and settings are supplied.

This is not an edge-worker deployment and no Cloudflare adapter is part of the documented runtime.

## Architectural constraints

- One property configuration and database per installation.
- Keep authorization, price calculation and lifecycle validation on the server.
- Use explicit DTOs/projections rather than serializing private Mongoose documents to client components.
- Keep analytics consent and data minimization intact.
- Treat payment ledger entries as records, not processor settlement.
- Do not cache private account, reservation, admin or API responses in the service worker.
- Add indexes, retention and migration notes when introducing durable state.
