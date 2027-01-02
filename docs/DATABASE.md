# Database Guide

The application uses MongoDB through Mongoose. One installation represents one property and one configured database. Reuse `src/lib/dbConnect.ts`; route handlers and components must not create independent connections.

## Domain models

The current source tree contains 15 domain models:

| Model | Responsibility |
|---|---|
| `User` | Guest/admin account, verification and password-reset metadata |
| `Room` | Room inventory, capacity, rates, amenities, images and availability |
| `Booking` | Stay dates, guest counts, price snapshot, lifecycle and cancellation request |
| `PropertySettings` | Branding, contact, currency, tax, timezone, check-in/out and add-ons |
| `Review` | Guest feedback and moderation state |
| `GalleryImage` | Managed gallery media and metadata |
| `HousekeepingTask` | Cleaning, inspection, assignment and maintenance state |
| `Enquiry` | Contact submission and follow-up workflow |
| `NewsletterSubscriber` | Email opt-in, consent and subscription state |
| `AdminAuditLog` | Actor, action, entity, timestamp and bounded metadata |
| `RateLimitCounter` | Shared fixed-window throttles and expiry |
| `AnalyticsEvent` | Pseudonymous visitor/session event and safe page/device data |
| `EmailLog` | SMTP recipient/template/status metadata and safe error summary |
| `PaymentLedger` | Per-booking manual transaction ledger |
| `BookingMessage` | Booking-scoped guest/admin conversation and read timestamps |

## Indexes and retention

- User email uniqueness is enforced by the user schema.
- Booking indexes support room/status/date overlap checks and guest booking chronology.
- Rate-limit counters use a compound unique key/window index and TTL cleanup.
- Reviews enforce the configured user/room uniqueness rule.
- Analytics events index session and visitor chronology and use an expiry timestamp with a 365-day TTL policy.
- Payment ledger uses a unique booking identifier and operational status/update indexes.
- Booking messages index booking chronology and unread lookups.
- Email activity indexes status, booking and creation time.

MongoDB TTL deletion is asynchronous; the retention window is not an exact-to-the-second deletion guarantee.

## Reservation integrity

Reservation price is derived on the server from room data, stay dates, guest count, configured tax and allowed add-ons. The booking stores the transaction-time price snapshot.

Booking creation acquires an atomic, short-lived per-room lease and checks for overlapping bookings. This reduces simultaneous request races, but it is not a complete distributed inventory ledger or a replacement for a transactional high-throughput reservation system.

## Payment ledger

A booking ledger stores its due amount and manual payment/refund entries. Updates compare against prior totals to prevent concurrent administrators from silently overwriting a balance. A refund entry is bounded by the net amount recorded as paid.

The ledger records external activity entered by staff. It does not connect to a bank or payment processor, initiate a payment, or confirm settlement.

## Analytics minimization

Analytics event records do not contain guest names, email addresses, phone numbers, account IDs, message bodies, raw query strings or raw IP addresses. Browser visitor/session identifiers are pseudonymous and must still be treated as potentially personal data under applicable privacy rules.

## Schema change workflow

1. Update the relevant model and required indexes.
2. Validate new fields at the route boundary and enforce access rules.
3. Plan for existing documents that lack newly introduced optional fields.
4. Test uniqueness conflicts, retry behavior and concurrent updates.
5. Document retention, export and deletion implications before collecting new data.
6. Never store credentials, plaintext reset tokens, OAuth secrets or payment-card data in application models.
