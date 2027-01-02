# Deployment Guide — Vercel / Node.js

The supported deployment shape is a standard Next.js application running on Node.js through Vercel. The current project does not use a Cloudflare Worker adapter, edge database runtime or custom server.

## Requirements

- Node.js 20.9 or newer (the quality workflow uses Node.js 22).
- npm and the committed lockfile.
- MongoDB connection string.
- Strong NextAuth secret and canonical HTTPS production origin.
- Optional configured integrations: SMTP, Google OAuth, Cloudinary and GA4.

## Local setup

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Configure required values before starting. Generate a high-entropy secret with `openssl rand -base64 32`. Never commit credentials or expose server-only secrets through `NEXT_PUBLIC_*` variables.

## Environment configuration

| Variable | Requirement | Purpose |
|---|---|---|
| `MONGODB_URI` | Required | MongoDB connection string |
| `NEXTAUTH_SECRET` | Required | Session signing and keyed analytics IP digest |
| `NEXTAUTH_URL` | Production | Canonical NextAuth origin |
| `NEXT_PUBLIC_BASE_URL` | Recommended | Absolute URLs in email templates |
| `EMAIL_USER`, `EMAIL_PASS` | SMTP enabled | Nodemailer sender credentials |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional | Google sign-in |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Uploads enabled | Cloudinary media uploads |
| `NEXT_PUBLIC_GA_ID` | Optional | GA4 measurement ID; consent still applies |
| `BOOTSTRAP_ADMIN_NAME`, `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_PASSWORD` | Bootstrap only | Initial administrator setup |
| `DEMO_READ_ONLY`, `NEXT_PUBLIC_DEMO_READ_ONLY` | Optional | Read-only showcase mode |

Use `.env.example` as the authoritative list of variable names and comments.

## First administrator and demo data

For an isolated database, set one-time bootstrap values and run:

```bash
npm run create-admin
```

The script refuses to create a second administrator. Remove the bootstrap password from the runtime environment after setup.

Optional illustrative content can be inserted into empty collections:

```bash
npm run seed:demo
```

Use a disposable preview database for demo data. The seed does not create a published reusable administrator password.

## Vercel deployment checklist

1. Import the developer's repository, `zainshah3464/Zain-Serenity`, into the hosting project.
2. Keep the detected Next.js framework and Node.js runtime.
3. Use `npm ci` for installation and `npm run build` for the production build.
4. Set environment variables separately for Development, Preview and Production.
5. Use a dedicated production MongoDB database with restricted network access.
6. Set `NEXTAUTH_URL` and `NEXT_PUBLIC_BASE_URL` to the final HTTPS domain.
7. Register exact Google OAuth callback URLs if Google sign-in is enabled.
8. Verify SMTP sender authentication and delivery; an application log is not proof of inbox delivery.
9. Verify Cloudinary upload credentials if uploads are enabled.
10. Exercise health, sign-in, room discovery, booking flow, admin status changes, invoice download and email activity.
11. Configure backups, restore tests, uptime monitoring and incident contacts.
12. Replace fictional property content and verify legal/privacy material before live use.

## Operational idempotency indexes

The repository includes a repeatable setup command for the unique sparse indexes used by checkout/payment recovery:

```bash
npm run ensure:operational-indexes
```

Run it against the target application database before deploying code that depends on those indexes. See [Operational Idempotency](./OPERATIONAL-IDEMPOTENCY.md).

## PWA requirements

Service workers require a secure context in production (HTTPS). The worker caches safe static assets and a generic offline explanation only. Rendered HTML and authenticated, booking, payment, messaging, admin or API responses are intentionally not cached.

## Release preparation

Run unit tests, TypeScript, lint review, production build and browser workflows. Review dependency audit findings, install required database indexes and exercise a preview deployment with preview credentials before promoting to production. SMTP, OAuth, Cloudinary and the final production host still require environment-specific acceptance checks.
