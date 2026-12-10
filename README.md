# Zain's Serenity — Hospitality Website Demo

> **Portfolio project / demonstration template.** Zain's Serenity is a fictional sample property used to demonstrate a single-property hospitality website and booking-management experience. It is not an operating hotel, resort, or guesthouse. The destination, history, awards, facilities, reviews, prices, and guest-facing claims are illustrative placeholders. Replace them with verified client information before using this code for a real business.

A full-stack single-property hospitality website built with Next.js App Router, React, TypeScript, MongoDB, and Mongoose. It includes a public guest experience and an administration area for managing rooms, bookings, users, and gallery content.

## Scope

This is a **single-property client-demo / portfolio template**, not a multi-tenant SaaS product. Each client deployment is intended for one property with its own branding, content, environment, and database.

## Features

### Guest experience
- Responsive landing page, property story, gallery, and contact form.
- Room catalogue and detail pages with galleries, amenities, ratings, and optional 3D room viewer.
- Date-based room search and reservation requests.
- Email/password authentication, email verification, Google OAuth, and password reset.
- Guest booking history and room reviews.

### Property administration
- Admin dashboard with booking and room insights.
- Room and gallery management, including Cloudinary-backed image uploads.
- Booking status management and guest/user administration.
- Google Analytics 4 integration when configured.

## Technology

- Next.js 16, React 19, TypeScript 5
- Tailwind CSS 4, Framer Motion, Lucide React
- MongoDB + Mongoose, NextAuth.js 4
- Nodemailer, Cloudinary, Google Analytics 4
- Three.js / React Three Fiber for the optional 3D room experience

## Requirements

- Node.js 20.9 or newer (recommended for Next.js 16)
- npm
- MongoDB connection string
- Optional: Google OAuth credentials, Gmail SMTP/app password, Cloudinary account, Google Analytics measurement ID

## Local setup

```bash
git clone https://github.com/ceylivo/Zain-Serenity-single-vendor.git
cd Zain-Serenity-single-vendor
npm install
```

Create `.env.local` in the project root:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
NEXTAUTH_SECRET=<long-random-secret>
NEXTAUTH_URL=http://localhost:3000

# Optional Google sign-in
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Optional Gmail SMTP
EMAIL_USER=
EMAIL_PASS=

# Optional Cloudinary uploads
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Optional Google Analytics 4
NEXT_PUBLIC_GA_ID=

# Public origin used in email links
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Generate a strong secret with `openssl rand -base64 32`. Never commit real credentials. Start the app:

```bash
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm test` | Run booking validation and auth-token unit tests |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

## Before adapting this for a real property

1. Replace the fictional name, story, imagery, room descriptions, amenities, prices, location, map coordinates, policies, and contact details.
2. Replace sample testimonials only with reviews collected with the property's consent.
3. Configure a dedicated production MongoDB database, NextAuth secret, OAuth application, email sender, Cloudinary account, and canonical public URL.
4. Configure an administrator account securely; never expose admin credentials or seed passwords in source control.
5. Review booking, cancellation, tax, currency, occupancy, and local consumer-protection requirements. The current demo checkout applies a fixed 10% tax estimate; replace it with the property's actual tax and fee rules. The unique review index may require deduplicating existing duplicate user/room reviews before first deployment.
6. Configure production rate limiting at the hosting/network layer. The included in-process limiter is best-effort and is not distributed across serverless instances.
7. Run lint, typecheck, production build, and end-to-end booking/authentication tests in the target environment.
8. Add backups, monitoring, error reporting, privacy/cookie notices, retention rules, and an incident process.

## Important implementation notes

- Booking totals are calculated from the room's server-side rate; browser-supplied totals are ignored.
- Booking creation now takes a short-lived, atomic per-room MongoDB lease before checking overlaps and inserting a reservation. The lease is released after the request and expires automatically after two minutes if the process stops unexpectedly. Add concurrency tests and consider a transaction/renewable lock before handling high-volume production inventory.
- The in-memory rate limiter is process-local. It is not a substitute for shared-store or edge/WAF rate limiting in a horizontally scaled deployment.
- `.npmrc` enables legacy peer resolution because NextAuth v4 advertises Nodemailer 7 as an optional peer for its unused Email provider; this app uses Credentials/Google providers and calls Nodemailer 10 directly for SMTP.
- Optional integrations require their corresponding environment variables.
- Never present demo content as real property marketing or imply that this fictional property exists.

## License

MIT. See [LICENSE](./LICENSE).

## Credits

Created as a software development portfolio project by Zain Shah. The property and all operational details shown in the demo are illustrative content only.
