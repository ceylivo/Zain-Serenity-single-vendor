# Security Guide

Security is enforced at the server boundary. Hidden buttons, client-side redirects and difficult-to-guess identifiers are not authorization controls.

## Authentication and authorization

- NextAuth.js v4 manages sessions for supported sign-in methods.
- Admin API handlers verify the active session and administrator role.
- Guest booking operations bind the requested booking to the authenticated user's identifier.
- Invoice and booking-conversation routes authorize the booking owner or an administrator.
- Sensitive updates validate identifiers, allowed fields, lifecycle transitions and actor privileges.
- Never trust a role, owner ID or payment state supplied by the browser.

## Input and output handling

- Treat JSON, query parameters, route IDs, uploaded files and cookies as untrusted.
- Bound string lengths, numeric ranges, pagination and array sizes.
- Whitelist update fields rather than spreading request bodies into MongoDB updates.
- Escape dynamic values inserted into email templates.
- Do not expose raw exception messages, MongoDB errors, token hashes or environment values to visitors.
- Use explicit projections and stable response DTOs; do not serialize private Mongoose documents into public components.

## Booking and financial integrity

- Calculate reservation prices on the server and persist a price snapshot.
- Validate room capacity, dates, availability and overlapping reservations.
- Use atomic room leases and conditional lifecycle changes to reduce concurrency races.
- Payment ledger updates use conditional totals and enforce recorded due/paid/refunded bounds.
- A ledger entry is not a payment gateway receipt; the application contains no payment-card storage or processor settlement integration.

## Analytics privacy

- Optional analytics events are not stored before analytics consent.
- Visitor/session IDs are random pseudonymous values, not account identifiers.
- Private/admin/API paths, query strings, fragments and unknown event properties are rejected.
- Raw IP addresses are not stored in AnalyticsEvent records. A keyed digest may be used for abuse/rate-limit context.
- Event records have a 365-day expiry policy; MongoDB TTL cleanup is asynchronous.
- Never add guest identity, contact details, special requests or message bodies to analytics properties.

## Email and conversations

- Email audit records contain recipient/template/status metadata and safe error summaries, not message bodies or authentication links.
- Booking conversation content is stored separately and returned only to the booking owner or admin.
- SMTP credentials remain server-side.
- Do not log passwords, reset links, verification tokens or full guest contact messages.

## PWA and caching

The service worker is restricted to safe static assets and a generic offline fallback. It excludes API, admin, login, registration, account, booking and reset routes. Do not cache private reservation data or administrative responses.

## Deployment controls

- Use strong, unique production secrets and separate preview/production environments.
- Restrict MongoDB network access and use least-privilege database credentials.
- Configure backups and perform restore tests.
- Use network-layer abuse protection for public endpoints.
- Review dependency audit results and update the committed lockfile deliberately.
- Confirm HTTPS, cookie attributes and canonical host settings.
- Restrict media upload credentials and validate uploaded file type/size.
- Review privacy and legal content for the actual property's jurisdiction before live use.

## Incident response

1. Revoke compromised provider secrets and sessions where supported.
2. Restrict affected accounts or deployments.
3. Preserve relevant audit records without copying secrets or private message bodies.
4. Determine affected data and systems from verified records.
5. Follow the property owner's and applicable legal notification obligations.
6. Restore from a verified backup only after the affected path is contained.
7. Record impact, corrective changes and verification evidence.
