# Product Roadmap and Scope

This document describes the current product boundary and sensible follow-on work. It is not a release promise or a claim that unverified features are already implemented.

## Current application foundation

The repository currently includes:

- Guest-facing property discovery, room catalogue/detail, reservation, account, booking history/detail, voucher, invoice and messaging journeys.
- Protected property workspaces for dashboard/overview, bookings, rooms, housekeeping, cancellations, gallery, settings, enquiries, reviews, users, messages, payment ledger, email activity, audit history, analytics, visitors and reports.
- Server-side booking validation, availability checks, saved price snapshots and constrained lifecycle transitions.
- Checkout recovery with idempotent housekeeping and audit follow-up.
- Fifteen Mongoose domain models and operational indexes.
- Consent-gated first-party analytics with pseudonymous visitor/session summaries.
- Tracked SMTP attempts, local PDF invoice generation and conservative PWA static/offline support.
- STILL / SOLA design tokens, page-owned composition and theme behavior.
- Unit, type, build and Playwright workflow coverage.

## Recommended next validation priorities

### Release assurance
- Keep authorization tests for cross-guest booking, invoice and message access.
- Exercise concurrent reservation and checkout-retry paths against the configured MongoDB version.
- Validate analytics accept/revoke behavior in a real browser and verify no persistence before consent.
- Test SMTP success/failure handling with an isolated account.
- Inspect invoice output for representative currencies and booking states.
- Verify the service-worker cache after authenticated navigation and a full application update.
- Exercise the deployed Vercel preview with isolated preview credentials before production promotion.

### Operational maturity
- Review message pagination and unread-state discoverability as real property usage grows.
- Evaluate report filters/export needs against actual staff workflows.
- Add email retry only with explicit idempotency, permission and attempt-limit design.
- Define operational retention/export/deletion procedures for visitor and guest records.
- Add property-specific notification preferences only when supported by an actual settings model and workflow.

### Product quality
- Continue keyboard, focus, contrast and reduced-motion checks across guest and admin states.
- Review page performance budgets for hero video, image delivery, 3D assets and client-side bundles.
- Expand test coverage where new persistent workflows are introduced.
- Keep the design system, page-level styles and documentation synchronized with source changes.

## Explicitly outside the current scope
- Multi-tenant SaaS, tenant provisioning, subscriptions or platform billing.
- Payment gateway integration, card capture, payout, settlement or automated refunds.
- OTA/channel-manager distribution or marketplace discovery.
- Cross-device identity resolution and person-level visitor surveillance.
- Offline reservation creation or offline admin mutation.
- Cloudflare Worker conversion or a replacement hosting architecture.
- Paid external providers without an explicit product requirement.

## Definition of done

A feature is ready when the server enforces ownership and role boundaries, persisted data has a documented schema/index plan, concurrent and failure paths are handled, the UI has accessible loading/empty/error/success states, tests cover meaningful behavior, documentation matches the implementation and the relevant deployment environment has been exercised.
