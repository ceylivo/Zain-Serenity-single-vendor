# Zain's Serenity — Product & Engineering Handbook

> Edition: January 2027  
> Product developer: Zain Shah  
> Source: https://github.com/zainshah3464/Zain-Serenity  
> License: MIT

## Executive brief

Zain's Serenity is a full-stack, single-property hospitality website and property-operations application. It connects the guest-facing journey — property discovery, room selection, reservation requests, guest accounts and post-booking service — to the staff workflows required to coordinate a stay: reservation review, room inventory, housekeeping, enquiries, reviews, guest conversations, email activity, recorded payments, audit history and operational reporting.

The product is deliberately a **single-property application**. Each installation is configured for one property and one MongoDB database. Separate properties require separate installations and data stores. This repository does not contain multi-tenant provisioning, subscriptions, OTA distribution, a marketplace or platform billing.

The property shown in the application is a fictional demonstration. Its name, narrative, photographs, room information, rates, address, testimonials, policies, awards and facilities must not be represented as verified information about a real business. A live adopter must replace and approve them.

### Verified implementation inventory

| Measure | Current source-tree count |
|---|---:|
| Guest-facing App Router page routes | 17 |
| Protected admin workspaces | 22 |
| Admin sign-in routes | 1 separate route |
| Mongoose domain models | 15 |
| Same-origin API route-handler files | 44 |
| Main quality workflow | 1 |

These counts describe route files and UI workspaces, not microservices or independent backend deployments.

![Product map](./assets/product-at-a-glance.svg)

## 1. Product definition and operating model

### The product in one sentence

A considered guest experience backed by a practical property-operations workspace, shipped as one configurable Next.js application.

### Who uses it

| Audience | Primary need | Product surface |
|---|---|---|
| Guest / traveller | Discover a room, understand the stay, request a booking and manage it afterwards. | Property pages, room catalogue/detail, booking, account, bookings, voucher, invoice and messages. |
| Front desk / administrator | Review reservations, coordinate rooms, respond to guests and keep operational records. | Admin bookings, cancellations, rooms, housekeeping, messages, enquiries, reviews and ledger. |
| Owner / manager | Understand current operations and website activity without confusing metrics with identified guests or ledger entries with settlement. | Dashboard, overview, analytics, visitors, reports, ledger and audit history. |
| Developer / technical reviewer | Understand the architecture, extend domain rules safely and deploy an installation. | Source tree, route handlers, models, scripts, environment guide and tests. |
| Recruiter / hiring panel | Evaluate product thinking, full-stack delivery, systems boundaries and engineering discipline. | Executive overview, screenshots, architecture, route/model inventory and quality workflow. |

### Product principles

1. **Server authority:** booking totals, ownership, role checks, availability and lifecycle changes are validated on the server.
2. **Operational accountability:** staff actions and key operational transitions have explicit records.
3. **Guest clarity:** guests can inspect their own booking, its saved price, documents and booking-scoped conversation.
4. **Privacy restraint:** optional analytics is consent-gated and uses pseudonymous browser/session identifiers.
5. **Honest financial semantics:** a manually recorded payment is not proof of processor settlement; a refund note does not move money.
6. **Page ownership:** editorial public pages and dense admin workspaces retain their own layout and visual hierarchy.
7. **Replaceable content:** sample property details are illustrative and must be replaced with owner-approved information.

### Explicit product boundaries

- One property per installation; no tenant switcher or subscription service.
- No marketplace, channel manager or OTA distribution layer.
- No card collection, payment gateway, processor settlement, payout or automatic refund integration.
- No offline booking creation or offline admin mutations.
- No cross-device visitor identity graph or person-level visitor CRM.
- SMTP attempts do not prove inbox placement or message reading.

## 2. Guest experience

The guest surface has 17 page routes. It starts with editorial property discovery and continues through room detail, reservation request and post-booking self-service.

| Route | Purpose |
|---|---|
| / | Property landing page and primary discovery. |
| /about | Property story and editorial content. |
| /rooms | Room catalogue and discovery. |
| /rooms/[id] | Room detail, amenities, media, reviews and 3D concept viewer. |
| /booking | Reservation request journey. |
| /gallery | Property image collection. |
| /contact | Contact and enquiry form. |
| /login, /register | Guest sign-in and registration. |
| /forgot-password, /reset-password | Account recovery. |
| /my-bookings | Guest reservation history. |
| /my-bookings/[id] | Guest reservation detail and booking conversation. |
| /my-bookings/[id]/voucher | Reservation voucher. |
| /privacy, /terms | Legal information surfaces. |
| /cookie-preferences | Consent preference management. |

![Reservation lifecycle](./assets/booking-lifecycle.svg)

### Reservation journey

1. The guest chooses a room, stay dates, guest counts and optional configured services.
2. The server validates the request and the property's local date rules.
3. A short-lived atomic per-room lease serializes competing requests.
4. Capacity and overlapping stays are checked.
5. The server calculates price from current room and property settings.
6. The booking stores the resulting price snapshot.
7. The guest can view their own booking, request cancellation, exchange booking-scoped messages and retrieve authorized voucher/invoice documents.

Guest submission features also include contact enquiries, room reviews and explicit newsletter opt-in. These are separate workflows; they should not be treated as one generic contact endpoint.

## 3. Property operations workspace

The protected admin area contains 22 workspaces plus a separate sign-in route at /admin/login.

| Workspace | Route | Responsibility |
|---|---|---|
| Dashboard | /admin | Operational snapshot and activity. |
| Overview | /admin/overview | Consolidated operating context. |
| Analytics | /admin/analytics | Consent-based traffic and event summaries. |
| Audit history | /admin/audit-logs | Administrative activity records. |
| Bookings | /admin/bookings | Reservation list and lifecycle actions. |
| Booking detail | /admin/bookings/[id] | Guest, room, price snapshot, ledger and conversation context. |
| Cancellations | /admin/cancellations | Cancellation request review. |
| Demo | /admin/demo | Guided product walkthrough. |
| Email activity | /admin/emails | Tracked SMTP attempts and failure summaries. |
| Enquiries | /admin/enquiries | Contact inbox and follow-up state. |
| Gallery | /admin/gallery | Property media management. |
| Housekeeping | /admin/housekeeping | Cleaning, inspection and maintenance tasks. |
| Messages | /admin/messages | Booking-scoped guest conversations. |
| Payments | /admin/payments | Staff-entered payment ledger records. |
| Reports | /admin/reports | Operational summaries and CSV output. |
| Reviews | /admin/reviews | Review moderation. |
| Rooms | /admin/rooms | Room inventory. |
| New room | /admin/rooms/new | Room creation. |
| Edit room | /admin/rooms/[id]/edit | Room configuration. |
| Settings | /admin/settings | Property operating configuration. |
| Users | /admin/users | Guest account administration. |
| Visitors | /admin/visitors | Pseudonymous visitor/session summaries. |

The private admin layout is a navigation and presentation boundary. Every admin API handler must verify the administrator session and role independently. Hiding a button or menu item is not authorization.

![Property operations workspace](../public/images/screenshots/admin-dashboard.png)

## 4. System architecture

Zain's Serenity is deployed as a single Next.js Node.js application. Guest and administrator interfaces call same-origin route handlers. Domain helpers centralize important rules; Mongoose models persist the application's operating records.

![System architecture](./assets/system-architecture.svg)

| Layer | Source area | Responsibility |
|---|---|---|
| Presentation | src/app, src/components | Public pages, guest account journeys, admin workspaces, themes and page-owned presentation. |
| HTTP boundary | src/app/api | Same-origin handlers, session resolution, role/ownership checks, input validation and response shaping. |
| Domain helpers | src/lib | Database reuse, pricing, availability, property-local time, rate limiting, email tracking, analytics filtering and invoice generation. |
| Persistence | src/models | Fifteen Mongoose schemas and their indexes. |
| Static/runtime assets | public | Brand marks, imagery, hero video, PWA manifest, service worker, offline page and 3D assets. |

### Configured services

- **MongoDB / Mongoose:** primary persistence layer.
- **Nodemailer / SMTP:** transactional notification attempts when configured.
- **Cloudinary:** configured media uploads.
- **Google OAuth:** optional identity provider.
- **Google Analytics 4:** optional and consent-gated.
- **Application PDF output:** reservation invoice PDFs are generated by application code.

These integrations are not a separate microservice fleet. Optional providers require environment credentials and environment-specific testing.

## 5. HTTP API surface

The 44 files under src/app/api contain same-origin Next.js route handlers; they are not a separately deployed API service.

### Public and guest operations

| Route | Methods | Responsibility |
|---|---|---|
| /api/health | GET | Database readiness check. |
| /api/rooms, /api/rooms/[id] | GET | Public room catalogue and detail. |
| /api/property-settings, /api/gallery | GET | Public-safe property settings and gallery data. |
| /api/reviews | POST | Submit a guest review. |
| /api/bookings | GET, POST | List own bookings and create a reservation. |
| /api/bookings/[id] | GET | Read own reservation. |
| /api/bookings/[id]/cancellation | POST | Request cancellation. |
| /api/bookings/[id]/invoice | GET | Authorized invoice download. |
| /api/bookings/[id]/messages | GET, POST | Read/send booking conversation. |
| /api/contact, /api/newsletter | POST | Persist contact enquiry and newsletter opt-in. |
| /api/analytics/events | POST | Consent-gated first-party event ingestion. |
| /api/auth/register, /api/auth/forgot-password, /api/auth/reset-password | POST | Account creation and recovery. |
| /api/auth/verify | GET | Verify account token. |
| /api/auth/[...nextauth] | NextAuth handlers | Session and provider handling. |

### Protected administrative operations

| Route | Methods | Responsibility |
|---|---|---|
| /api/admin/analytics, /api/admin/audit-logs | GET | Analytics summaries and activity history. |
| /api/admin/bookings/[id] | GET, PATCH | Read reservation and apply allowed status transition. |
| /api/admin/bookings/export | GET | Booking export. |
| /api/admin/cancellations | GET, PATCH | List and review cancellation requests. |
| /api/admin/dashboard, /api/admin/overview, /api/admin/stats | GET | Operational dashboard/summary data. |
| /api/admin/emails | GET | Tracked email activity. |
| /api/admin/enquiries | GET, PATCH | List and update enquiries. |
| /api/admin/gallery | GET, POST | List and add gallery items. |
| /api/admin/gallery/[id] | PATCH, DELETE | Update and remove a gallery item. |
| /api/admin/housekeeping | GET, POST, PATCH | List, create and update housekeeping tasks. |
| /api/admin/payments | GET, POST | Read and record manual ledger entries. |
| /api/admin/reports | GET | Operational report and CSV response. |
| /api/admin/reviews | GET, PATCH | List and moderate reviews. |
| /api/admin/rooms | GET, POST | List and create rooms. |
| /api/admin/rooms/[id] | GET, PUT, PATCH, DELETE | Read, replace, update and remove a room. |
| /api/admin/rooms/stats | GET | Room statistics. |
| /api/admin/settings | PATCH | Update property settings. |
| /api/admin/upload | POST | Configured media upload. |
| /api/admin/users | GET | List users. |
| /api/admin/users/[id] | PATCH, DELETE | Update and remove a user. |
| /api/admin/verify-user | POST | Admin-assisted verification. |
| /api/admin/visitors | GET | Pseudonymous visitor/session summaries. |

### API consumer contract

Handlers must validate identifiers, dates, amounts, enum values, pagination, request sizes and caller privileges. They should return narrow DTOs/projections, not raw database documents. Personal and operational responses must not enter public caches. A committed booking or enquiry remains committed when a notification attempt fails.

## 6. Persistence and domain model

The repository contains 15 Mongoose models.

| Model | Persisted responsibility |
|---|---|
| User | Guest/admin account and authentication metadata. |
| Room | Inventory, capacity, rates, amenities, media and availability. |
| Booking | Stay dates, guests, saved price snapshot, lifecycle and cancellation request. |
| PropertySettings | Property identity, currency, timezone, tax, arrival/departure rules and add-ons. |
| Review | Guest feedback and moderation state. |
| GalleryImage | Property media metadata. |
| HousekeepingTask | Cleaning, inspection, assignment and maintenance workflow. |
| Enquiry | Contact submission and follow-up state. |
| NewsletterSubscriber | Email opt-in and subscription state. |
| AdminAuditLog | Actor, action, entity and bounded metadata. |
| RateLimitCounter | Shared throttling counters and expiry. |
| AnalyticsEvent | Pseudonymous event, visitor/session and safe page/device metadata. |
| EmailLog | SMTP recipient/template/status and safe error summary. |
| PaymentLedger | Per-booking manually recorded transaction ledger. |
| BookingMessage | Booking-scoped guest/admin message and read timestamps. |

![Domain model responsibilities](./assets/domain-model-map.svg)

### Persistence principles

- Use the shared dbConnect helper for connection reuse.
- Keep uniqueness, chronology, date/room overlap, throttling, idempotency and retention indexes aligned with query patterns.
- Do not put message bodies or password-reset links in email audit rows.
- Do not put contact details or message text into analytics event properties.
- MongoDB TTL deletion is asynchronous; an expiresAt policy is not an exact-to-the-second deletion guarantee.
- For new durable fields, document compatibility with existing documents, indexes, retention and migration behavior.

## 7. Reservation integrity and operational records

### Price and availability authority

The server loads the current room and property configuration, validates the guest request and calculates the amount. The browser must never be trusted to supply a final amount. The booking persists a price snapshot so future changes to a room's current price do not rewrite the original transaction-time booking amount.

An atomic short-lived per-room lease serializes competing booking requests before overlapping stays are checked. This mitigates common request races; it is not a full distributed inventory ledger or a substitute for a high-volume reservation platform with transactional inventory and channel synchronization.

### Lifecycle values

The current Booking model includes pending, confirmed, checked_in, checked_out, cancelled, expired and no_show. Administrative transition handlers check the prior state. Arrival/departure actions also apply the configured property-local timing and room-readiness rules.

### Checkout recovery

Checkout is recorded with a durable recovery-pending marker. The retry path ensures the related housekeeping task and administrative audit record exist before clearing the marker. Unique idempotency indexes prevent a retry from creating duplicate logical follow-up records.

### Payment ledger boundary

The admin ledger records staff-entered cash, bank-transfer or externally processed transaction details. Refund entries describe an external refund arranged outside the application. The app does not charge cards, initiate transfers/refunds, settle funds or reconcile a payment processor. An invoice reflects the booking and the recorded ledger information; it is not proof of processor settlement.

## 8. Authentication, security and privacy

- NextAuth.js v4 manages configured sign-in methods.
- Admin API handlers verify the active session and administrator role.
- Guest booking reads, cancellation requests, invoice retrieval and booking conversations verify booking ownership.
- Never trust a role, owner ID, amount or booking status supplied by the browser.
- Validate ObjectIds, dates, counts, enums, amount bounds, strings, arrays, pagination and uploaded media.
- Whitelist update fields; do not spread raw request objects into MongoDB updates.
- Use explicit projections and response DTOs; do not expose stack traces, provider secrets or token hashes.
- Keep credentials server-side; never store card data, plaintext reset tokens or OAuth secrets in application models.

### Service worker boundary

The service worker is limited to safe static assets and a generic offline page. It does not cache authenticated pages, booking data, admin screens or API responses. Offline reservation creation and admin mutations are not supported.

## 9. Consent-gated analytics and communication

![Analytics data flow](./assets/analytics-data-flow.svg)

### Analytics collection

Optional first-party event collection begins only after the visitor accepts analytics consent. The browser uses a random visitor identifier in local storage and a tab-scoped session identifier in session storage. An inactivity boundary of approximately 30 minutes separates sessions. Event names and custom properties are allow-listed. Private/admin/API paths and query strings are rejected. Raw IP addresses are not stored in AnalyticsEvent documents; the retention expiry policy is 365 days and MongoDB TTL cleanup is asynchronous.

Admin Analytics, Visitors and Reports provide aggregate or pseudonymous summaries. They are not a guest CRM, cross-device identity system or person-level surveillance interface.

### Email and booking messages

Booking messages are persisted against their reservation and accessible only to the booking owner or an administrator. Tracked SMTP attempts record recipient/template/status metadata and a bounded safe error summary; they do not store full message bodies or authentication/reset links. A failed email send does not roll back a saved enquiry or booking operation.

## 10. STILL / SOLA design system

**Identity:** STILL  
**Visual direction:** SOLA  
**Design statement:** Editorial luxury. Digital precision.

| Token | Hex | Use |
|---|---|---|
| Forest Ink | #17211B | Main ink and dark text |
| Warm Paper | #F1EFE6 | Primary canvas |
| Soft Surface | #FBFAF5 | Raised surface |
| Paper Muted | #E8E7DC | Secondary surface |
| Volt Citron | #D9FB62 | Primary action and selection |
| Clay Coral | #E47A5F | Restrained secondary accent |
| Moss Mineral | #A8B2A4 | Supporting detail |
| Muted Ink | #58635A | Secondary text |
| Deep Forest | #0E1510 | Dark canvas |
| Deep Forest 2 | #223129 | Dark elevated surface |
| Line | #D9DED3 | Border and divider |

The semantic public tokens live in src/app/globals.css. Admin shell tokens live in src/app/admin/admin-shell.css. Preserve html[data-theme="light|dark"] and the still-theme local-storage contract. Do not add another theme persistence mechanism or force an OS preference over a saved user choice.

Display typography uses a restrained system-serif stack; interface typography uses system sans-serif; labels and metadata use system monospace. Motion should remain purposeful and respect reduced-motion preferences. Page-specific layout belongs to the owning route/component rather than a universal global page stylesheet.

## 11. Technology and integration inventory

| Area | Implementation | Operating note |
|---|---|---|
| App framework | Next.js 16.5.1 | App Router and Node.js deployment. |
| UI runtime | React 19.2.8 | Server/client component boundaries. |
| Language | TypeScript 5 | Checked in CI. |
| Styling | Tailwind CSS 4 and colocated/page-owned styles | Shared tokens are not page templates. |
| Motion and UI | Framer Motion, Lucide React, Recharts | Existing application UI dependencies. |
| 3D | Three.js, React Three Fiber, Drei | Draco decoder assets are copied at postinstall. |
| Data | MongoDB and Mongoose 9 | One database per installation. |
| Authentication | NextAuth.js 4, bcryptjs | Configured credentials and optional Google OAuth. |
| Email | Nodemailer 10 | Requires external SMTP configuration. |
| Media | Cloudinary | Optional configured uploads. |
| Measurement | First-party analytics and optional GA4 | Consent-gated. |
| Hosting | Node.js / Vercel | Primary documented runtime. |
| Packaging | Docker/OCI on GHCR | Published after successful main CI. |

## 12. Deployment and template adoption

### Environment variables

| Variable | Purpose | Requirement |
|---|---|---|
| MONGODB_URI | MongoDB connection string. | Required |
| NEXTAUTH_SECRET | Session signing and keyed security context. | Required |
| NEXTAUTH_URL | Canonical NextAuth origin. | Production |
| NEXT_PUBLIC_BASE_URL | Canonical public origin for metadata/absolute links. | Recommended |
| EMAIL_USER, EMAIL_PASS | SMTP sender credentials. | SMTP enabled |
| GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET | Google OAuth. | Optional |
| CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | Cloud media uploads. | Uploads enabled |
| NEXT_PUBLIC_GA_ID | GA4 measurement ID. | Optional |
| BOOTSTRAP_ADMIN_NAME, BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_PASSWORD | One-time initial administrator. | Bootstrap only |
| DEMO_READ_ONLY, NEXT_PUBLIC_DEMO_READ_ONLY | Read-only demonstration mode. | Optional |

Use .env.example as the authoritative variable inventory; it is more reliable than copying a value list from an old handoff document.

### Ready-made template adoption checklist

Before deploying a real property installation, the receiving owner and developer must verify:

- Property name, logo, address, location, coordinates, contact channels and approved story.
- Room inventory, capacities, amenities, photographs, rates, discounts, add-ons and currency.
- Tax rules, check-in/out boundaries, property timezone, cancellation policy and guest instructions.
- Privacy notice, terms, cookie/analytics consent, retention and guest data handling.
- Production MongoDB URI, least-privilege database user, backups and a tested restore procedure.
- First administrator and staff access; remove bootstrap credentials after setup.
- HTTPS, canonical URLs, cookies and any OAuth callback URLs.
- SMTP delivery, Cloudinary uploads and optional GA4 in the actual target environment.
- Booking lifecycle, cross-guest authorization, invoice and conversation access.
- Housekeeping recovery, recorded payment boundaries and operational reports.
- Monitoring, incident ownership, rollback and support escalation.

The template does not supply real property facts, legal advice, payment-provider processing or a live hosting subscription.

## 13. GitHub Container Registry distribution

This is a runnable application rather than a reusable npm library. The package workflow publishes a Docker/OCI image to the developer's personal GitHub Container Registry namespace only after the validated main workflow succeeds. It uses the repository Actions secret `ZAIN_GHCR_TOKEN`, authenticated as `zainshah3464`, with the `write:packages` scope.

Image names:

~~~text
ghcr.io/zainshah3464/zain-serenity:latest
ghcr.io/zainshah3464/zain-serenity:sha-<short-commit>
~~~

Pull and run:

~~~bash
docker pull ghcr.io/zainshah3464/zain-serenity:latest
docker run --env-file .env -p 3000:3000 ghcr.io/zainshah3464/zain-serenity:latest
~~~

The image contains the web application only. MongoDB and provider credentials remain external. The container uses a non-root runtime, Next.js standalone output and local Draco assets. The image currently targets linux/amd64. Check package visibility and repository access after first publication; GHCR packages may be private initially and can be switched to Public in package settings when appropriate.

The package identity is the developer's personal namespace and points to the supplied source repository. It is deliberately independent of the repository used to run the CI workflow.

## 14. Quality engineering and release evidence

The main GitHub Actions quality workflow is named TypeScript, tests, build and security. It provisions MongoDB 7 and uses Node.js 22. Its validation sequence includes:

1. npm ci using the committed lockfile.
2. Node unit tests via npm test.
3. TypeScript via npm run typecheck.
4. ESLint with zero warnings allowed.
5. Production dependency audit at high severity.
6. Next.js production build.
7. Playwright installation and Chromium.
8. Operational idempotency index installation and isolated browser fixtures.
9. Public smoke and protected admin workflow tests.

A release record should contain the exact source commit, the completed workflow URL, test/build result, package image digest/tag and any external-provider acceptance checks. A screenshot artifact or a successful earlier commit is not proof that the current commit passed.

## 15. CEO, HR and recruiter review guide

### CEO / property owner

Assess whether the product fits a single property's operating model. Review its guest booking journey, admin booking/housekeeping workflows, staff communication, payment-ledger semantics, data protection boundaries and total hosting/provider dependencies. Before adoption, require verified property data, an operating owner, a backup/restore owner and a support process.

### HR / recruiter

The project demonstrates end-to-end product delivery across public UX, authenticated guest flows, protected admin operations, data modeling, REST-style route handlers, integration boundaries, responsive visual design, tests and deployment documentation. The repository should be reviewed as a single-vendor hospitality application, not described as a live production hotel or a multi-tenant SaaS platform.

Suggested evidence to review:

- Guest experience and route coverage.
- Admin workspace breadth and real server-backed actions.
- 15-model persistence inventory and 44 API route files.
- Server-owned pricing, availability and booking lifecycle.
- Security/consent model and financial-system boundaries.
- Quality workflow, reproducible documentation and container build.

### CTO / technical interviewer

Ask the candidate to trace a booking request from its page/API boundary into validation, room lease, overlap check, price snapshot and the resulting admin lifecycle. Then examine authorization, idempotent checkout recovery, Mongoose index design, email audit minimization, analytics consent and service-worker cache exclusions.

### Product / design leader

Review how public storytelling and room discovery coexist with dense operational workflows. Inspect the STILL / SOLA semantic palette, saved theme behavior, page-owned style decisions, information hierarchy, responsive table treatment and loading/empty/error/success states.

### Recommended demonstration sequence

1. Explore the public property and room catalogue.
2. Open a room detail and explain room/capacity/amenity data.
3. Walk through the reservation request and server-authoritative price boundary.
4. Open the guest booking detail, voucher/invoice and booking conversation.
5. Review admin dashboard, reservation management and housekeeping.
6. Review enquiries/reviews, recorded payment ledger, email activity and audit history.
7. Review Analytics and Visitors after consent, then Reports/CSV.
8. Finish with architecture, model/API inventory, quality workflow and template-adoption boundaries.

This sequence demonstrates product breadth without implying an external payment gateway or real property data.

## 16. Developer onboarding and handoff

### Source map

| Area | Location |
|---|---|
| Routes/layouts/API | src/app |
| Public/admin UI | src/components |
| Domain rules/integrations | src/lib |
| Mongoose models | src/models |
| Public assets/PWA/media | public |
| Admin bootstrap/demo seed/indexes/Draco setup | scripts |
| Unit tests | tests |
| Browser workflows | e2e |
| Engineering documentation | docs |

### Quick start

~~~bash
npm ci
cp .env.example .env.local
npm run dev
~~~

Before using admin functionality, set the required database/authentication variables and bootstrap the first administrator with the intended initial setup. Do not seed demonstration records into a production database.

### Common commands

| Command | Purpose |
|---|---|
| npm run dev | Development server. |
| npm test | Unit tests. |
| npm run typecheck | TypeScript check. |
| npm run lint -- --max-warnings=0 | Blocking lint check. |
| npm run build | Production build. |
| npm start | Serve the production build. |
| npm run create-admin | Bootstrap the first administrator. |
| npm run seed:demo | Insert sample records into an empty/disposable database. |
| npm run ensure:operational-indexes | Install checkout/payment idempotency indexes. |
| npm run docs:build | Build shareable PDFs from Markdown sources. |
| npm run docs:verify | Verify generated PDF pages and extracted text. |

For new admin routes, keep the route under the protected admin layout, add the navigation entry and authorize every API operation independently. Preserve response DTOs, private cache semantics, the theme contract and meaningful loading/empty/error/success states.

## 17. Maintenance and release checklist

### Before release

- Confirm the target commit and review the complete diff.
- Run installation, unit tests, typecheck, lint, production dependency audit and production build.
- Exercise cross-guest authorization, admin role checks, concurrent bookings, cancellations, invoices and conversations.
- Confirm operational idempotency indexes exist and checkout retries do not duplicate records.
- Test analytics consent acceptance and withdrawal; confirm private paths never persist.
- Inspect the service-worker cache after authenticated navigation and update.
- Test SMTP/OAuth/Cloudinary with dedicated non-production credentials.
- Validate a Vercel preview or optional container with dedicated preview database/secrets.

### After release

- Monitor the generic readiness endpoint and application availability. Investigate degraded database readiness before treating booking or admin workflows as healthy.
- Review redacted server errors, SMTP failure rates and configured media-upload failures. Never copy passwords, reset links, guest messages or payment details into shared incident notes.
- Record the deployed commit, container tag/digest, successful quality-run URL and deployment environment so an issue can be traced to the exact release.
- Confirm automated database backups and run a restore exercise on a documented schedule. A backup that has never been restored is not proven recovery.
- Review administrator access when staff roles change, rotate provider credentials when access owners change and remove one-time bootstrap secrets after initial setup.
- Keep rollback instructions, incident contacts, known limitations and the property owner's operational escalation path available to the people supporting the installation.
- Revisit analytics consent, event retention and guest-data handling whenever the property's privacy policy or applicable obligations change.

Preserve the single-property product boundary unless a separate multi-tenant architecture is designed, threat-modelled and approved.

---

**Designed and developed by Zain Shah.**  
Source: https://github.com/zainshah3464/Zain-Serenity  
License: MIT.
