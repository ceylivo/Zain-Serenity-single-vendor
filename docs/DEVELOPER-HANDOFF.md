# Zain's Serenity — Developer Handoff

**Developer:** Zain Shah  
**Source repository:** https://github.com/zainshah3464/Zain-Serenity  
**Application:** Single-property hospitality website and property-operations workspace  
**License:** MIT

## 1. Handoff summary

This document is for a developer taking over, installing, extending or adapting the application. The verified source inventory contains 17 guest-facing page routes, 22 protected admin workspaces plus a separate sign-in page, 15 Mongoose models and 44 same-origin API route-handler files.

One deployment represents one property and its MongoDB database. There is no tenant provisioning, SaaS subscription layer, marketplace, OTA channel manager, payment gateway or offline operational writes. The sample property is fictional until its details are replaced with verified, owner-approved content.

## 2. Prerequisites

| Requirement | Baseline |
|---|---|
| Node.js | 20.9 or newer; CI uses Node.js 22. |
| Package manager | npm with the committed lockfile. |
| Database | MongoDB; CI provisions MongoDB 7 for browser fixtures. |
| Core secrets | MONGODB_URI, NEXTAUTH_SECRET, production NEXTAUTH_URL. |
| Optional integrations | SMTP, Cloudinary, Google OAuth and GA4 when enabled. |
| Container runtime | Docker Engine or another OCI-compatible runtime, optional. |

## 3. Clone and start

~~~bash
git clone https://github.com/zainshah3464/Zain-Serenity.git
cd Zain-Serenity
npm ci
cp .env.example .env.local
npm run dev
~~~

Open http://localhost:3000. Keep credentials in .env.local; never commit it or expose server secrets with a NEXT_PUBLIC_ variable.

## 4. Environment configuration

| Variable | Purpose | Requirement |
|---|---|---|
| MONGODB_URI | MongoDB connection string. | Required |
| NEXTAUTH_SECRET | Session secret and keyed analytics context. | Required |
| NEXTAUTH_URL | Canonical NextAuth origin. | Production |
| NEXT_PUBLIC_BASE_URL | Public base origin for absolute links and metadata. | Recommended |
| EMAIL_USER, EMAIL_PASS | SMTP sender credentials. | SMTP enabled |
| GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET | Google OAuth credentials. | Optional |
| CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET | Media upload credentials. | Uploads enabled |
| NEXT_PUBLIC_GA_ID | GA4 measurement ID; consent still applies. | Optional |
| BOOTSTRAP_ADMIN_NAME, BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_PASSWORD | One-time first-admin bootstrap. | Bootstrap only |
| DEMO_READ_ONLY, NEXT_PUBLIC_DEMO_READ_ONLY | Read-only demo mode and visible banner. | Optional |

Use .env.example as the authoritative variable inventory. The first administrator script is intended for initial setup and refuses to create a second administrator. Remove bootstrap credentials after setup.

## 5. Useful commands

~~~bash
npm ci
npm test
npm run typecheck
npm run lint -- --max-warnings=0
npm run build
npm start
~~~

Operational/setup scripts:

~~~bash
npm run create-admin
npm run seed:demo
npm run ensure:operational-indexes
~~~

Documentation commands (after installing the pinned Python PDF tools and Pandoc):

~~~bash
npm run docs:build
npm run docs:verify
~~~

Only seed a disposable database. Run the operational index command against the target database before deploying code that depends on checkout-recovery indexes.

## 6. Architecture and safe change boundaries

| Area | Source location |
|---|---|
| App pages, layouts and route handlers | src/app |
| Guest and admin UI | src/components |
| Business rules and integrations | src/lib |
| Database schemas | src/models |
| Brand, imagery, video, PWA and 3D media | public |
| Bootstrap, demo seed, index setup and Draco copy | scripts |
| Unit tests | tests |
| Browser workflows | e2e |
| Product/engineering documentation | docs |

Before changing a workflow:

1. Read its App Router page and API handler.
2. Verify session, role and booking-ownership checks at the server boundary.
3. Keep request validation and persisted data changes in the appropriate server helper/model.
4. Preserve explicit response DTOs and private cache behavior.
5. Add or update tests for normal and failure paths.
6. Update route, model and operational documentation when the contract changes.

### Critical business invariants

- The server calculates the reservation price; browser totals are not authoritative.
- Booking creation acquires a short-lived atomic per-room lease and checks overlapping stays.
- The booking stores a price snapshot.
- Admin booking transitions check the prior state and property-local operating rules.
- Checkout recovery and unique idempotency indexes prevent duplicate housekeeping/audit follow-up.
- Payment-ledger entries are external/manual records; the application initiates no processor charge or refund.
- Optional analytics is consent-gated; visitor/session identifiers are pseudonymous.
- Email audit rows contain metadata and safe errors, not message bodies or reset tokens.
- The service worker excludes authenticated pages, booking data, admin routes and API responses.

## 7. Testing and CI

The TypeScript, tests, build and security workflow provisions MongoDB 7 and uses Node.js 22. It runs dependency installation, unit tests, TypeScript, blocking ESLint, production dependency audit, production build and Playwright browser workflows.

High-value regression paths:

- Guest A cannot access Guest B's booking, invoice or conversation.
- Admin APIs reject non-admin sessions.
- Invalid dates, room capacity and availability are rejected.
- Concurrent room booking attempts respect the lease/overlap checks.
- Checkout retry does not duplicate housekeeping or audit records.
- Analytics persists nothing before consent and excludes private paths/query strings.
- Email failure does not erase persisted enquiries/bookings.
- Payment entries/refunds remain within ledger bounds.
- PWA cache excludes private account/booking/admin/API data.

A route screenshot artifact does not prove that the overall quality workflow succeeded. Record the exact commit SHA and completed workflow result.

## 8. Vercel deployment

1. Import the developer repository into the hosting project.
2. Keep the standard Next.js Node.js runtime.
3. Use npm ci and npm run build.
4. Set separate preview and production credentials and databases.
5. Set NEXTAUTH_URL and NEXT_PUBLIC_BASE_URL to the HTTPS deployment origin.
6. Test SMTP, Cloudinary and OAuth callback URLs only when those integrations are enabled.
7. Exercise room discovery, guest booking, admin status transitions, invoice, conversation, email activity and consent in preview.
8. Confirm backups, restore tests, monitoring, incident contacts and rollback.

## 9. Optional GHCR application image

The application is distributed as a Docker/OCI image, not as an npm library. After the main quality workflow succeeds, the container workflow publishes:

~~~bash
docker pull ghcr.io/zainshah3464/zain-serenity:latest
docker run --env-file .env -p 3000:3000 ghcr.io/zainshah3464/zain-serenity:latest
~~~

The image contains the Next.js application only. MongoDB and runtime secrets are external. The image is tagged `latest` and with a commit-specific immutable tag. NEXT_PUBLIC_BASE_URL is a public build-time value, so build a property-specific image with the correct canonical origin when required. The publish workflow uses the `ZAIN_GHCR_TOKEN` Actions secret (personal token with `write:packages`) to publish under `zainshah3464`; confirm package visibility in settings after first publication.

## 10. Final handoff ownership

| Owner | Handoff item |
|---|---|
| Property owner | Approved identity, location, inventory, pricing, policies, legal text, content and guest support channels. |
| Technical owner | Production database, secrets, backup/restore, monitoring, rollback and deployment access. |
| Administrator | First-admin bootstrap, staff roles, operating rules, booking/cancellation and housekeeping procedures. |
| Developer | Commit SHA, quality-run URL, package image tag/digest, known limitations and follow-up tasks. |

**Designed and developed by Zain Shah.**  
Source: https://github.com/zainshah3464/Zain-Serenity. MIT License.
