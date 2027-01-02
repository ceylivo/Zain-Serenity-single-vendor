# Zain's Serenity

<p align="center"><strong>Hospitality experience. Property operations. One connected application.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.1-17211B?style=flat-square&logo=nextdotjs" alt="Next.js 16.5.1" />
  <img src="https://img.shields.io/badge/React-19.2.8-087EA4?style=flat-square&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb" alt="MongoDB and Mongoose" />
  <img src="https://img.shields.io/badge/License-MIT-D9FB62?labelColor=17211B&style=flat-square" alt="MIT License" />
</p>

![Product map](./docs/assets/product-at-a-glance.svg)

Zain's Serenity is a full-stack, **single-property hospitality website and property-operations application**. It connects guest discovery, room detail and reservation requests with the operating workspace used to coordinate bookings, room readiness, housekeeping, guest communication, reviews, recorded payments and reporting.

The repository is a fictional property showcase and an MIT-licensed software template. It is not a live hotel, booking marketplace, payment processor or multi-tenant SaaS platform. Property identity, imagery, room details, prices, address, testimonials, facilities and policies are illustrative until replaced with verified, owner-approved information.

## Project at a glance

| Surface | Current implementation |
|---|---|
| Guest experience | **17 routes** for discovery, rooms, booking, accounts, booking history, vouchers, invoices and guest conversations. |
| Property operations | **22 protected admin workspaces** plus a separate sign-in page. |
| Persistence | **15 Mongoose domain models** for guest, room, booking, settings, housekeeping, communication, audit, analytics and ledger records. |
| HTTP surface | **44 same-origin API route files** with server-side authentication, authorization and validation. |
| Application foundations | Server-side pricing and availability, booking price snapshots, checkout idempotency, consent-gated analytics and conservative PWA support. |
| Visual system | STILL / SOLA identity, page-owned layouts, responsive public/admin experiences and saved light/dark themes. |

## Product surfaces

### Guest experience

![Room discovery](./public/images/screenshots/rooms-page.png)

Room discovery and detail, property story, gallery, date-based reservation requests, guest sign-in/registration, booking history, vouchers, invoice downloads, booking messages, contact enquiries, reviews and newsletter opt-in.

### Property operations

![Property operations dashboard](./public/images/screenshots/admin-dashboard.png)

A protected workspace for dashboard/overview, reservations, cancellations, room inventory, housekeeping, gallery, settings, enquiries, reviews, users, booking conversations, email activity, manual payment ledger, audit history, analytics, pseudonymous visitors and CSV reports.

### How the application works

![Hospitality workflow overview](./docs/assets/serenity-workflow-overview.gif)

## Engineering architecture

![Application architecture](./docs/assets/system-architecture.svg)

| Layer | Implementation |
|---|---|
| Application | Next.js 16.5.1 App Router, React 19.2.8, TypeScript 5 |
| Interface | Tailwind CSS 4, Framer Motion, Lucide React, Recharts |
| Interactive media | Three.js, React Three Fiber, Drei |
| Persistence | MongoDB and Mongoose 9 |
| Authentication | NextAuth.js 4 |
| Email / media | Nodemailer SMTP and Cloudinary when configured |
| Optional measurement | First-party consent-gated events and optional GA4 |
| Runtime | Node.js; Vercel is the primary documented deployment |
| Container distribution | GHCR Docker/OCI image after successful main CI |

### Reservation integrity

The server validates room, dates, capacity, property-local rules and configured add-ons. A short-lived atomic per-room lease serializes competing requests before overlapping stays are checked. Price is calculated server-side and stored as a booking snapshot. Checkout recovery uses durable markers and idempotent housekeeping/audit follow-up.

![Booking lifecycle](./docs/assets/booking-lifecycle.svg)

### Privacy-aware analytics

Optional first-party events are persisted only after analytics consent. Visitor and tab-session identifiers are pseudonymous; event names and custom properties are allow-listed. Private/admin/API paths and query strings are excluded. Raw IP addresses are not stored in analytics event documents.

![Analytics data flow](./docs/assets/analytics-data-flow.svg)

## Local development

Requirements: Node.js 20.9 or later (CI uses Node.js 22), npm and MongoDB. SMTP, Cloudinary, Google OAuth and GA4 are optional integrations.

~~~bash
git clone https://github.com/zainshah3464/Zain-Serenity.git
cd Zain-Serenity
npm ci
cp .env.example .env.local
npm run dev
~~~

Configure MONGODB_URI, NEXTAUTH_SECRET and the canonical NEXTAUTH_URL in .env.local. Keep secrets server-side and never commit environment files.

### Quality commands

~~~bash
npm ci
npm test
npm run typecheck
npm run lint -- --max-warnings=0
npm run build
~~~

Other scripts:

~~~bash
npm run create-admin
npm run seed:demo
npm run ensure:operational-indexes
~~~

Run demo seeding only against a disposable database. The admin bootstrap is for initial setup and refuses to create a second administrator.

## Documentation, handbooks and project assets

| Document | Audience / purpose |
|---|---|
| [Documentation index](./docs/README.md) | Master guide and source map. |
| [Project & Engineering Handbook](./docs/PROJECT-HANDBOOK.pdf) | CEO, owners, HR/recruiters, product/design leaders and engineering reviewers. |
| [Developer Handoff](./docs/DEVELOPER-HANDOFF.pdf) | Clone, configure, test, deploy and maintain the template. |
| [Executive README PDF](./README.pdf) | Shareable overview for portfolio and stakeholder review. |
| [Project handbook source](./docs/PROJECT-HANDBOOK.md) | Detailed product and engineering reference. |
| [Developer handoff source](./docs/DEVELOPER-HANDOFF.md) | Editable technical onboarding guide. |
| [Packaging guide](./docs/PACKAGING.md) | GHCR distribution and visibility. |
| [API reference](./docs/API-REFERENCE.md) · [Database](./docs/DATABASE.md) · [Security](./docs/SECURITY.md) | Backend contracts and data boundaries. |
| [Deployment](./docs/DEPLOYMENT.md) · [Testing](./docs/TESTING.md) · [Analytics](./docs/ANALYTICS.md) | Release and operations guidance. |
| [Design system](./docs/STILL-SOLA-DESIGN-SYSTEM.md) · [Admin workspace guide](./docs/ADMIN-22-PAGE-REDESIGN-PLAN.md) | STILL / SOLA and protected workspaces. |
| [Product roadmap](./docs/ROADMAP.md) · [Changelog](./docs/CHANGELOG.md) | Evidence-gated priorities, acceptance criteria and release history. |
| [Screenshot collection](./serenity-screenshots.pdf) | Existing guest/admin screenshots. |

The PDFs are rebuilt from the committed Markdown sources by the successful-main-CI documentation workflow; the SVG diagrams and animated GIF are generated by the versioned asset builder.

## GitHub Packages

This is a runnable application, not an npm library. The verified application image is published to the developer's personal GitHub Container Registry namespace after the main quality workflow succeeds. The workflow uses a narrowly scoped Actions secret named `ZAIN_GHCR_TOKEN` (a personal access token with `write:packages`) rather than publishing under a maintainer namespace:

~~~bash
docker pull ghcr.io/zainshah3464/zain-serenity:latest
docker run --env-file .env -p 3000:3000 ghcr.io/zainshah3464/zain-serenity:latest
~~~

MongoDB and optional provider services remain externally configured. The container image does not include a database or third-party service account. See [Packaging](./docs/PACKAGING.md).

## Template adoption boundary

Before a live launch, replace all sample property identity, address, coordinates, room inventory, rates, tax, timezone, check-in/out rules, policies, legal text, imagery, testimonials and contact channels with verified property-owned information. Use a dedicated production database and administrator; verify backups, restore, consent, SMTP, media uploads and operational workflows.

## Developer and source

**Designed and developed by [Zain Shah](https://github.com/zainshah3464/Zain-Serenity).**

Source repository: [github.com/zainshah3464/Zain-Serenity](https://github.com/zainshah3464/Zain-Serenity).

## License

MIT. See LICENSE.
