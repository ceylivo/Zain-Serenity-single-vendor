# Zain's Serenity

<p align="center">
  <strong>A considered hospitality experience, supported by a complete property operations workspace.</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-D9FB62?labelColor=17211B&style=flat-square"></a>
  <a href="https://nextjs.org/"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16.5.1-17211B?style=flat-square&logo=nextdotjs"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript"></a>
  <a href="https://www.mongodb.com/"><img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white"></a>
</p>

![Product map](./docs/product-at-a-glance.svg)

Zain's Serenity is a full-stack, single-property hospitality website and operations application. It connects public room discovery and reservation journeys with the day-to-day work behind a property: booking administration, room readiness, housekeeping, guest communication, payment records, analytics and reporting.

The project is a fictional property showcase and an MIT-licensed software template. A compact [project overview PDF](./README.pdf) is included for sharing. It is not a live hotel, booking marketplace or multi-tenant SaaS service. Property stories, photographs, room details, reviews, rates, coordinates, policies and contact information are illustrative until replaced with verified, property-owned information.

## Project at a glance

| Area | Implemented scope |
| --- | --- |
| Guest experience | Property pages, room discovery and detail, reservation journey, accounts, booking history, vouchers, invoices and booking conversations |
| Property operations | Admin dashboard, 22 protected workspaces, rooms, bookings, housekeeping, enquiries, reviews, messages, ledger and audit history |
| Insight | Consent-based first-party analytics, pseudonymous visitor sessions, operational reports and CSV export |
| Communication | Tracked SMTP attempts, booking conversations, enquiry notifications and newsletter opt-in |
| Application foundations | MongoDB/Mongoose persistence, server-side pricing and access checks, PWA manifest and conservative offline support |
| Presentation | STILL / SOLA visual identity, responsive layouts, light/dark themes and a 3D room concept viewer |

## See the application

### Guest experience

<p align="center">
  <img src="./public/images/screenshots/rooms-page.png" alt="Room discovery page" width="49%">
  <img src="./public/images/screenshots/gallery.png" alt="Property gallery" width="49%">
</p>

### Property operations

<p align="center">
  <img src="./public/images/screenshots/admin-dashboard.png" alt="Property operations dashboard" width="49%">
  <img src="./public/images/screenshots/admin-booking.png" alt="Reservation management workspace" width="49%">
</p>

### How the application fits together

![Illustrated workflow overview](./docs/assets/serenity-workflow-overview.svg)

The animation is an explanatory diagram of the implemented application flow, not a screen recording. Open the [system architecture](./docs/system-architecture.svg), [reservation lifecycle](./docs/booking-lifecycle.svg) and [analytics data flow](./docs/analytics-data-flow.svg) for larger vector diagrams.

## Application surface

### Guest-facing journeys

- Editorial home page, property story, gallery, contact and room catalogue.
- Room detail pages with capacity, amenities, imagery, availability and optional services.
- Account registration, email verification, sign-in and password recovery.
- Reservation requests with server-calculated pricing, tax, add-ons and a stored price snapshot.
- Guest booking history, reservation detail, cancellation request and printable voucher.
- Booking-specific conversation with the property team.
- Authorized PDF invoice download.
- Room reviews, contact enquiries and explicit newsletter opt-in.
- Privacy, terms and cookie-preference pages.

### Property operations

The protected admin area contains 22 operational screens in addition to its separate sign-in page:

- Dashboard and consolidated overview.
- Reservation list, reservation detail, cancellation review and booking status workflow.
- Room inventory, room creation and room editing.
- Gallery management and property settings.
- Housekeeping tasks, inspection and maintenance availability.
- Enquiry inbox, review moderation and user administration.
- Booking conversations and read-state handling.
- Manual payment ledger, email activity and administrative audit history.
- Analytics, pseudonymous visitor sessions and operational reports with CSV output.
- A demo walkthrough and optional read-only demonstration mode.

### Operational integrity

Reservation totals are calculated on the server; browser-submitted totals are not authoritative. Availability is checked against stay dates and an atomic per-room booking lease. Booking records retain the price snapshot used at creation. Administrative transitions validate prior states and configured property-local check-in/check-out rules.

The payment ledger records transactions entered by staff, such as cash, bank transfer or an externally processed terminal payment. A refund entry records an external refund. The application does **not** charge cards, connect to a payment gateway, initiate refunds, settle funds or reconcile a processor.

### Analytics and privacy

Optional first-party analytics begin only after the visitor accepts analytics consent. The browser uses pseudonymous visitor and tab-session identifiers; event names and custom properties are allow-listed. Private/admin/API paths and query strings are excluded. Raw IP addresses are not stored in analytics event documents. Event expiry is configured for 365 days; MongoDB TTL cleanup is asynchronous.

### Progressive web app

The manifest, icons and service-worker registration provide installability metadata and a generic offline fallback. The worker is deliberately conservative: it can cache safe static assets, but does not cache rendered HTML, authenticated pages, booking data, admin pages or API responses. Offline reservation creation and offline administration are not supported.

## Engineering architecture

![System architecture](./docs/system-architecture.svg)

The repository uses the Next.js App Router as its presentation and server-route layer, React and TypeScript for application UI, MongoDB through Mongoose for persistence, and existing integrations for SMTP, image uploads and optional analytics. The implementation is organized around explicit route handlers, domain helpers and Mongoose models rather than a separate service fleet.

| Layer | Implementation |
| --- | --- |
| Application | Next.js 16.5.1 App Router, React 19, TypeScript |
| UI and motion | Tailwind CSS 4, Framer Motion, Lucide React, Recharts |
| Interactive media | Three.js, React Three Fiber and Drei |
| Persistence | MongoDB and Mongoose |
| Authentication | NextAuth.js 4 |
| Email | Nodemailer with configured SMTP |
| Media uploads | Cloudinary |
| Optional measurement | Google Analytics 4, consent-gated |
| Runtime and hosting | Node.js, standard Next.js deployment on Vercel |
| Document output | Application-generated reservation invoice PDFs |

See [Architecture](./docs/ARCHITECTURE.md) for component boundaries and data flow, [Database](./docs/DATABASE.md) for collections and indexes, and [API Reference](./docs/API-REFERENCE.md) for implemented route handlers.

## Local development

### Requirements

- Node.js 20.9 or later (the repository quality workflow uses Node.js 22).
- npm.
- A MongoDB database for account, booking and administration workflows.
- Optional SMTP, Cloudinary, Google OAuth and GA4 credentials for the corresponding integrations.

### Install and configure

Clone the developer's project repository:

~~~bash
git clone https://github.com/zainshah3464/Zain-Serenity.git
cd Zain-Serenity
npm ci
~~~

Copy .env.example to .env.local and configure the variables required for the features being exercised. Keep all credentials server-side; do not commit secrets or expose private values with a NEXT_PUBLIC_ prefix.

Then run:

~~~bash
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000).

### Optional database setup

For a fresh, disposable database, the demo seed inserts illustrative records into empty collections:

~~~bash
npm run seed:demo
npm run create-admin
~~~

The administrator bootstrap script is designed for initial setup and refuses to create a second administrator. Remove bootstrap credentials from the environment after use. Do not use sample content as verified information about a real property.

If a deployment introduces the operational idempotency indexes, run the documented index step against the target database before serving the updated application:

~~~bash
npm run ensure:operational-indexes
~~~

See [Deployment](./docs/DEPLOYMENT.md) for environment setup and release checks.

## Quality commands

~~~bash
npm ci
npm test
npm run typecheck
npm run lint
npm run build
~~~

| Command | Purpose |
| --- | --- |
| npm run dev | Start the development server |
| npm test | Run Node.js unit tests |
| npm run typecheck | Run TypeScript without emitting files |
| npm run lint | Run ESLint |
| npm run build | Create the production build |
| npm start | Serve the production build |
| npm run seed:demo | Seed illustrative data into empty collections |
| npm run create-admin | Bootstrap the first administrator |
| npm run ensure:operational-indexes | Install the idempotency indexes documented for the operational workflows |

The repository's GitHub Actions quality workflow is the reference for automated CI checks. Local and CI checks do not replace acceptance testing of external SMTP, OAuth, Cloudinary or production deployment credentials. See [Testing](./docs/TESTING.md).

## Documentation and visual resources

| Resource | What it covers |
| --- | --- |
| [Documentation index](./docs/README.md) | Entry point to the product and engineering guides |
| [Product brief](./docs/PRODUCT.md) and [feature catalogue](./docs/FEATURES.md) | Product intent and implemented capability boundaries |
| [Architecture](./docs/ARCHITECTURE.md) and [API reference](./docs/API-REFERENCE.md) | Runtime layers and route-handler contracts |
| [Database](./docs/DATABASE.md) and [security](./docs/SECURITY.md) | Persistence, access control and data handling |
| [Analytics](./docs/ANALYTICS.md) and [testing](./docs/TESTING.md) | Consent model, events and verification strategy |
| [Design system](./docs/STILL-SOLA-DESIGN-SYSTEM.md) and [UI implementation reference](./docs/STILL-SOLA-UI-UX-AUDIT.md) | Visual language, route surfaces and responsive ownership |
| [Admin workspace guide](./docs/ADMIN-22-PAGE-REDESIGN-PLAN.md) | Protected operational screens and design constraints |
| [Developer guide](./docs/DEVELOPER-GUIDE.md), [contribution guide](./docs/CONTRIBUTING.md) and [code of conduct](./docs/CODE-OF-CONDUCT.md) | Working conventions |
| [Deployment](./docs/DEPLOYMENT.md), [troubleshooting](./docs/TROUBLESHOOTING.md) and [FAQ](./docs/FAQ.md) | Setup and operating guidance |
| [Roadmap](./docs/ROADMAP.md), [changelog](./docs/CHANGELOG.md) and [idempotency notes](./docs/OPERATIONAL-IDEMPOTENCY.md) | Scope, release notes and operational indexes |
| [Project README PDF](./README.pdf) | Shareable document versions |
| [Full screenshot collection](./serenity-screenshots.pdf) | Existing application screenshots |

## Adapting the showcase for a real property

Before a live client launch, replace the fictional property identity and all illustrative content with information approved by the property owner. Verify room inventory, rates, tax, currency, timezone, check-in/out settings, cancellation policy, coordinates, amenities, imagery, testimonials, legal text, branding and contact channels. Configure a dedicated production database and administrator, test transactional email, review consent and retention obligations, and validate backups, restore procedures and monitoring.

This repository is a single-property application. Separate installations use their own property configuration and database; no tenant provisioning or SaaS subscription layer is included.

## Developer and source

**Designed and developed by [Zain Shah](https://github.com/zainshah3464/Zain-Serenity).**

The developer's project repository is [github.com/zainshah3464/Zain-Serenity](https://github.com/zainshah3464/Zain-Serenity).

## License

MIT. See [LICENSE](./LICENSE).
