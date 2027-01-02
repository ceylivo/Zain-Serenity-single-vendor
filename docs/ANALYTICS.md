# First-Party Analytics Guide

## Purpose

The application includes a first-party event collector backed by MongoDB. It summarizes public website activity and selected booking-funnel events. Analytics are optional and are not required for authentication, reservations or property operations.

## Consent lifecycle

The browser checks the `analytics_consent=accepted` preference. Until that preference exists:

- visitor/session identifiers are not created or persisted for analytics;
- the analytics component does not submit first-party events;
- the event API does not persist an event without the consent cookie;
- optional GA4 storage remains denied.

After consent, the browser creates a random visitor identifier in local storage and a tab-scoped session identifier in session storage. A session uses an approximately 30-minute inactivity boundary. Withdrawing consent clears the relevant browser identifiers and stops further event submission.

Use the existing Cookie Preferences interface to change consent. The UI emits the consent-change event after saving so analytics can start or stop without requiring a full reload.

## Event catalogue

The model allow-list includes event types for session start, page view/exit, room view, booking start/create/cancellation request, contact submission, newsletter subscription, login, registration, site search, PWA installation and bounded custom events. The exact event names are defined in `src/models/AnalyticsEvent.ts`.

## Payload and minimization

The event API accepts pseudonymous visitor/session IDs, an allow-listed event name, a normalized public path, optional title/referrer origin, device/browser/OS hints, bounded engagement duration and approved custom properties.

Allowed custom property keys are defined in `src/lib/analyticsProperties.ts`. The server rejects:

- admin and API paths;
- query strings, fragments, protocol-relative paths, backslashes and control characters;
- malformed visitor/session IDs and unknown event names;
- unknown property keys, non-finite numbers and oversized strings.

Do not send guest names, email addresses, phone numbers, account IDs, special requests, contact message text, booking message content or authentication tokens.

Raw IP addresses are not stored in AnalyticsEvent documents. A keyed SHA-256 digest may be computed using the server secret for rate-limit/abuse context; if the secret is absent, no digest is stored. Never expose this digest to guest endpoints.

## Persistence and retention

Event records contain visitor/session IDs, event name, normalized path, timestamps, optional page/referrer/device metadata, engagement duration and allow-listed custom properties. A TTL index expires records according to the 365-day `expiresAt` policy. MongoDB TTL deletion is asynchronous.

The visitor workspace displays pseudonymous sessions, not identified people or a cross-device CRM.

## Admin reporting surfaces

- **Analytics:** visitors, sessions, page views, booking starts/creates, traffic trends, top pages, sources, devices and event mix.
- **Visitors:** recent pseudonymous sessions, entry page, device/browser/OS, page count and last-seen time.
- **Reports:** booking statuses, confirmed reservation value by currency, recorded payment ledger status, traffic and contact enquiries.

These admin endpoints require an admin session and return private/no-store data.

## Development checks

1. No browser analytics identifiers are persisted before consent.
2. No event is stored without the server-side consent cookie.
3. Accepting or withdrawing consent takes effect immediately.
4. Query parameters and private paths are rejected.
5. Unsafe properties and malformed IDs are rejected.
6. A new installation returns stable empty summaries.
7. Admin analytics endpoints reject non-admin requests.

See [Security](./SECURITY.md), [API Reference](./API-REFERENCE.md) and [Testing](./TESTING.md).
