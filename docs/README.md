# Zain's Serenity — Documentation and Delivery Index

This documentation set describes the actual single-property hospitality application: guest journeys, 22 protected operations workspaces, 44 same-origin API route files, 15 Mongoose models, server-side booking integrity, analytics/privacy, security, design system, deployment and template adoption.

**Designed and developed by [Zain Shah](https://github.com/zainshah3464/Zain-Serenity)**  
**Developer source:** [zainshah3464/Zain-Serenity](https://github.com/zainshah3464/Zain-Serenity)  
**License:** MIT  
**Runtime:** Next.js App Router on Node.js

## Read by audience

| Reader | Start here |
|---|---|
| CEO / property owner | [Project Handbook](./PROJECT-HANDBOOK.pdf), [Product](./PRODUCT.md), [Template adoption](./PROJECT-HANDBOOK.md#12-deployment-and-template-adoption). |
| HR / recruiter | [Executive README](../README.pdf), [Project Handbook](./PROJECT-HANDBOOK.pdf), [README](../README.md). |
| CTO / engineering leader | [Architecture](./ARCHITECTURE.md), [API reference](./API-REFERENCE.md), [Database](./DATABASE.md), [Security](./SECURITY.md), [Testing](./TESTING.md). |
| Product / design leader | [Feature catalogue](./FEATURES.md), [STILL / SOLA design system](./STILL-SOLA-DESIGN-SYSTEM.md), [Admin workspace guide](./ADMIN-22-PAGE-REDESIGN-PLAN.md). |
| Incoming developer | [Developer Handoff PDF](./DEVELOPER-HANDOFF.pdf), [Developer Handoff source](./DEVELOPER-HANDOFF.md), [Developer Guide](./DEVELOPER-GUIDE.md). |
| DevOps / release owner | [Deployment](./DEPLOYMENT.md), [Packaging](./PACKAGING.md), [Testing](./TESTING.md), [Operational idempotency](./OPERATIONAL-IDEMPOTENCY.md). |

## Engineering references

- [Product brief](./PRODUCT.md) and [feature catalogue](./FEATURES.md)
- [Project & Engineering Handbook](./PROJECT-HANDBOOK.md) and [Developer Handoff](./DEVELOPER-HANDOFF.md)
- [Architecture](./ARCHITECTURE.md) and [API reference](./API-REFERENCE.md)
- [Database](./DATABASE.md), [security](./SECURITY.md), [analytics](./ANALYTICS.md)
- [Deployment](./DEPLOYMENT.md), [packaging](./PACKAGING.md), [testing](./TESTING.md)
- [STILL / SOLA design system](./STILL-SOLA-DESIGN-SYSTEM.md), [style ownership](./STYLE-OWNERSHIP.md)
- [Admin workspace guide](./ADMIN-22-PAGE-REDESIGN-PLAN.md), [UI implementation reference](./STILL-SOLA-UI-UX-AUDIT.md)
- [Developer guide](./DEVELOPER-GUIDE.md), [contributing](./CONTRIBUTING.md), [code of conduct](./CODE-OF-CONDUCT.md)
- [FAQ](./FAQ.md), [troubleshooting](./TROUBLESHOOTING.md), [roadmap](./ROADMAP.md), [changelog](./CHANGELOG.md)

## Visual system

### Product map
![Product map](./assets/product-at-a-glance.svg)

### Application architecture
![System architecture](./assets/system-architecture.svg)

### Reservation lifecycle
![Booking lifecycle](./assets/booking-lifecycle.svg)

### Data and privacy
![Analytics data flow](./assets/analytics-data-flow.svg)

### Persistence domains
![Mongoose model map](./assets/domain-model-map.svg)

### Product workflow animation
![Application workflow](./assets/serenity-workflow-overview.gif)

## PDF deliverables

- [Executive README PDF](../README.pdf)
- [Project & Engineering Handbook](./PROJECT-HANDBOOK.pdf)
- [Developer Handoff](./DEVELOPER-HANDOFF.pdf)
- [Existing screenshot collection](../serenity-screenshots.pdf)

The three generated PDFs are built from committed Markdown sources by the successful `build-documents` job in `.github/workflows/quality.yml`. The successful `publish-container` job builds the GHCR image from the same validated commit.. The source Markdown remains authoritative and editable.

## Reading conventions

- Paths in the API reference are same-origin Next.js route handlers, not a separately deployed API server.
- Environment-based integrations are optional until provider credentials are configured.
- One deployment represents one property. There is no tenant provisioning or SaaS subscription layer.
- Payment-ledger entries record external/offline transactions and do not move money.
- Analytics identifiers are pseudonymous and consent-gated; they are not verified guest identities.
- The example property is fictional until replaced with property-owner-approved details.

## Source and license

Designed and developed by [Zain Shah](https://github.com/zainshah3464/Zain-Serenity). Distributed under the MIT License; see the repository root LICENSE file.
