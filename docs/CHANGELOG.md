# Changelog

This file summarizes product-level capability changes. The Git history remains the authoritative record for commit authorship and exact file-level changes.

## Current application capabilities

### Guest experience
- Responsive property pages, room catalogue/detail, gallery and contact journey.
- Authenticated guest registration, verification, sign-in and password recovery.
- Date-based reservations with server-side price calculation and persisted price snapshots.
- Guest booking history/detail, cancellation requests, vouchers, invoice PDFs and booking messages.
- Review submission, newsletter opt-in, privacy, terms and cookie preferences.

### Property operations
- Protected dashboard and consolidated overview.
- Reservation lifecycle, cancellation review and booking detail.
- Room inventory, gallery, property settings and housekeeping.
- Enquiry triage, review moderation and user administration.
- Booking conversation inbox, SMTP email activity and admin audit history.
- Manual payment ledger, analytics, pseudonymous visitors and reports with CSV output.

### Application foundations
- MongoDB/Mongoose domain models and indexes.
- Server-side session/role/ownership checks and booking validation.
- Atomic per-room booking lease and overlap checks.
- Idempotent checkout housekeeping/audit recovery.
- Consent-based first-party analytics with allow-listed event properties.
- Tracked SMTP attempts and local PDF invoice generation.
- Web manifest, service worker and public offline fallback with private-route exclusions.
- STILL / SOLA visual system, responsive page composition and light/dark themes.

## Security and capability boundaries
- Analytics events are consent-gated and exclude private paths and unsafe properties.
- Raw IP addresses are not persisted in analytics event documents.
- Booking messages, invoices and admin details enforce server-side ownership or role checks.
- The service worker excludes private application routes and API responses.
- Email logs store metadata and safe error summaries, not message bodies or reset tokens.
- The payment ledger records staff-entered external/offline transactions only; it does not connect to a payment processor or initiate refunds.
- The product remains a single-property application, not a multi-tenant SaaS platform.
