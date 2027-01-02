# API Reference

All routes are Next.js App Router handlers under `src/app/api`. They are same-origin application endpoints, not a separately deployed API product. Private responses must not be publicly cached.

## Public and guest routes

| Method | Route | Purpose / access |
|---|---|---|
| GET | `/api/health` | Generic readiness response |
| GET | `/api/rooms` | Public room catalogue/search |
| GET | `/api/rooms/:id` | Public room detail |
| GET | `/api/property-settings` | Public-safe property settings |
| GET | `/api/gallery` | Public gallery content |
| GET | `/api/reviews` | Approved public reviews |
| POST | `/api/reviews` | Submit review; authenticated guest |
| GET / POST | `/api/bookings` | List own bookings / create booking; authenticated guest |
| GET | `/api/bookings/:id` | Read own booking; owner check |
| POST | `/api/bookings/:id/cancellation` | Request cancellation; owner check |
| GET | `/api/bookings/:id/invoice` | Download invoice; owner or admin |
| GET / POST | `/api/bookings/:id/messages` | Read/send booking conversation; owner or admin |
| POST | `/api/contact` | Persist contact enquiry and attempt notification; rate-limited |
| POST | `/api/newsletter` | Store newsletter opt-in |
| POST | `/api/analytics/events` | Ingest consented first-party events |
| POST | `/api/auth/register` | Register account |
| GET | `/api/auth/verify` | Verify account token |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password |
| NextAuth handlers | `/api/auth/[...nextauth]` | Session and provider callbacks |

## Admin routes

Every admin endpoint checks the administrator session in its handler. The private layout is a navigation and presentation boundary, not a substitute for API authorization.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/admin/analytics` | Event/session aggregates and traffic summaries |
| GET | `/api/admin/audit-logs` | Administrative activity |
| GET / PATCH | `/api/admin/bookings/:id` | Read detail / apply allowed status transition |
| GET | `/api/admin/bookings/export` | Export bookings |
| GET / PATCH | `/api/admin/cancellations` | List / review cancellation requests |
| GET | `/api/admin/dashboard` | Dashboard data |
| GET | `/api/admin/overview` | Consolidated operational overview |
| GET | `/api/admin/stats` | Admin statistics |
| GET | `/api/admin/emails` | Paginated SMTP activity |
| GET / PATCH | `/api/admin/enquiries` | List / update enquiries |
| GET / POST | `/api/admin/gallery` | List / add gallery items |
| PATCH / DELETE | `/api/admin/gallery/:id` | Update / delete gallery item |
| GET / POST / PATCH | `/api/admin/housekeeping` | List / create / update housekeeping tasks |
| GET | `/api/admin/visitors` | Pseudonymous visitor/session summaries |
| GET | `/api/admin/reports` | Operational report; supports CSV response |
| GET / POST | `/api/admin/payments` | Read / record manual ledger transactions |
| GET / PATCH | `/api/admin/reviews` | List / moderate reviews |
| GET / POST | `/api/admin/rooms` | List / create rooms |
| GET / PUT / PATCH / DELETE | `/api/admin/rooms/:id` | Read / replace / update / delete room |
| GET | `/api/admin/rooms/stats` | Room statistics |
| PATCH | `/api/admin/settings` | Update property settings |
| POST | `/api/admin/upload` | Upload configured media |
| GET | `/api/admin/users` | List users |
| PATCH / DELETE | `/api/admin/users/:id` | Update / delete user |
| POST | `/api/admin/verify-user` | Admin-assisted user verification |

## Reservation request principles

The guest booking endpoint expects a room identifier, check-in/check-out values, guest/child counts and optional add-on identifiers. The server validates the request, loads room and property settings, acquires a short atomic per-room lease, checks capacity and overlapping reservations, calculates the price and stores the resulting price snapshot. Browser-submitted totals are not authoritative.

## Message example

```http
POST /api/bookings/:id/messages
Content-Type: application/json
```

```json
{ "message": "Could you confirm the arrival time?" }
```

The handler checks booking ownership or admin role and bounds the message input. The conversation record is separate from email delivery metadata.

## Manual payment ledger boundary

```http
POST /api/admin/payments
Content-Type: application/json
```

```json
{
  "bookingId": "mongo-booking-id",
  "type": "payment",
  "amount": 125,
  "method": "bank_transfer",
  "reference": "BANK-REFERENCE",
  "notes": "Recorded by front desk"
}
```

This records an externally performed transaction. It does not charge a card, initiate a transfer, call a payment processor or issue a refund.

## Response and security guidance

- Authenticate the actor and verify booking ownership or admin role on the server.
- Validate identifiers, status transitions, dates, amounts, pagination and request sizes.
- Use explicit DTOs/projections and private/no-store cache headers for sensitive data.
- Never expose exception internals, SMTP secrets, token hashes or private analytics digests.
- A saved enquiry or booking change is not proof that an email reached the guest's inbox.
