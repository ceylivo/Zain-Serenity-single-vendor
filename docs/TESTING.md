# Testing and Quality Guide

The repository uses Node's built-in test runner, TypeScript checks, ESLint and Playwright browser workflows in GitHub Actions. The quality workflow uses Node.js 22 and provisions MongoDB 7 for database-backed browser fixtures.

## Local validation

```bash
npm ci
npm test
npm run typecheck
npm run lint
npm run build
```

The lint command is available locally. The workflow's legacy lint audit is configured as non-blocking; a green aggregate workflow does not mean every legacy lint warning has been eliminated.

## Test layers

### Unit tests

Current unit coverage includes:

- Booking date and guest-input validation.
- Email template escaping and generated markup.
- Pricing and optional-service calculations.
- Rate-limit primitives and request IP extraction.
- Currency and stay-date formatting.
- Property timezone and local-time handling.
- Analytics path filtering, safe property allow-listing and identifier validation.
- Invoice PDF response envelope and external-settlement disclaimer.
- Operational idempotency and domain helper behavior.

### Type and production build

The quality workflow runs `tsc --noEmit` and creates a production Next.js build. New route handlers must follow the installed Next.js route-context signatures and keep client-only APIs out of server modules.

### Browser workflows

Playwright tests cover public route smoke paths, theme behavior, guest booking journeys and admin workflows. The admin workflow suite exercises actions such as booking state changes, settings, housekeeping, cancellations, moderation, newsletter consent and room operations.

## Regression expectations

### Authorization
- Guest A cannot read or message Guest B's booking.
- Admin endpoints reject unauthenticated and non-admin sessions.
- Invoice access is limited to the booking owner or admin.

### Booking and operations
- Invalid dates, capacity and room availability are rejected.
- Concurrent requests cannot both acquire the same active room lease.
- Booking totals are derived by the server and snapshots remain stable.
- Invalid lifecycle transitions are rejected.
- Check-in/out obey property-local rules and room readiness.
- Checkout retry does not create duplicate housekeeping or audit records.

### Analytics and email
- Events are not persisted before consent.
- Private paths, query strings and unsafe properties are rejected.
- Email delivery failure does not erase a persisted enquiry or booking change.
- Email audit records never contain full message bodies or authentication links.

### Payment ledger and invoices
- Payment amounts cannot exceed outstanding recorded due.
- Refund entries cannot exceed the net amount recorded paid.
- Concurrent ledger updates return a conflict rather than silently overwriting.
- Invoice output uses the saved booking price snapshot and configured currency.
- Invoice text distinguishes manual/external records from processor settlement.

### PWA
- Manifest metadata and referenced icons resolve.
- The service worker installs with existing static assets.
- Private account, booking, admin and API responses are not cached.

## CI workflow

The authoritative quality workflow is `.github/workflows/quality.yml`. It runs on pushes and pull requests targeting the main branch. Inspect the specific run's job summaries and logs rather than inferring a result from source configuration alone.

## Release evidence

For a release, record the commit SHA, workflow URL, actual test result, known environment-only checks and any SMTP/Cloudinary/OAuth acceptance evidence. Do not claim that a production environment has been verified unless it was deployed and exercised.

Local Playwright availability is not guaranteed by the root package manifest; follow the workflow's setup or add a properly locked development dependency before treating a local E2E command as reproducible.
