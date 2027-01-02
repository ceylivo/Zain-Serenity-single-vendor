# Zain's Serenity — Project Documentation

This documentation set describes the implemented single-property hospitality application: its guest journeys, protected property workspaces, server routes, persistence model, security boundaries, design system, deployment shape and verification approach.

**Project author and developer:** [Zain Shah](https://github.com/zainshah3464/Zain-Serenity)  
**Source repository:** [zainshah3464/Zain-Serenity](https://github.com/zainshah3464/Zain-Serenity)  
**License:** MIT  
**Application runtime:** Next.js App Router on Node.js

## Read by topic

| Guide | Purpose |
| --- | --- |
| [Product brief](./PRODUCT.md) | Product definition, audiences and explicit scope |
| [Feature catalogue](./FEATURES.md) | Guest, property operations, analytics, messaging and PWA capabilities |
| [Architecture](./ARCHITECTURE.md) | Runtime boundaries, request flow and architecture diagram |
| [API reference](./API-REFERENCE.md) | Implemented HTTP route handlers and access expectations |
| [Database guide](./DATABASE.md) | Mongoose models, relationships, indexes and retention |
| [Security guide](./SECURITY.md) | Sessions, authorization, data minimization and deployment controls |
| [Analytics guide](./ANALYTICS.md) | Consent lifecycle, event model and visitor summaries |
| [Deployment guide](./DEPLOYMENT.md) | Local configuration, Vercel deployment and release preparation |
| [Testing guide](./TESTING.md) | Unit, type, build, browser and acceptance test layers |
| [Developer guide](./DEVELOPER-GUIDE.md) | Source organization and implementation conventions |
| [Admin workspace guide](./ADMIN-22-PAGE-REDESIGN-PLAN.md) | Protected operational screen inventory and interaction constraints |
| [UI implementation reference](./STILL-SOLA-UI-UX-AUDIT.md) | Guest/admin route inventory and presentation ownership |
| [STILL / SOLA design system](./STILL-SOLA-DESIGN-SYSTEM.md) | Palette, typography, motion, themes and brand assets |
| [Style ownership](./STYLE-OWNERSHIP.md) | Shared stylesheets and page-owned styling rules |
| [Contributing](./CONTRIBUTING.md) and [code of conduct](./CODE-OF-CONDUCT.md) | Contribution quality and community expectations |
| [Troubleshooting](./TROUBLESHOOTING.md) and [FAQ](./FAQ.md) | Common setup and product questions |
| [Changelog](./CHANGELOG.md) and [roadmap](./ROADMAP.md) | Scope notes, release context and validation priorities |
| [Operational idempotency](./OPERATIONAL-IDEMPOTENCY.md) | Unique indexes and safe checkout/payment retry behavior |
| [Hero video optimization](./VIDEO-OPTIMIZATION.md) | Source inspection and safe rendition workflow |

## Visual system map

### Complete product surface

![Product overview](./product-at-a-glance.svg)

### Runtime architecture

![System architecture](./system-architecture.svg)

### Reservation integrity and staff handoff

![Reservation lifecycle](./booking-lifecycle.svg)

### Consent-aware measurement

![First-party analytics flow](./analytics-data-flow.svg)

### Illustrated workflow animation

![Hospitality workflow overview](./assets/serenity-workflow-overview.svg)

The workflow GIF is an explanatory vector-style sequence, not recorded application footage. The repository also contains the [full screenshot collection](../serenity-screenshots.pdf).

## PDF references

- [README presentation PDF](../README.pdf)
- [Project and engineering handbook](./PROJECT-HANDBOOK.pdf)
- [Application screenshots](../serenity-screenshots.pdf)

## Reading conventions and capability boundaries

- Paths in the API reference describe same-origin Next.js route handlers, not a separately hosted API service.
- Environment-based integrations are optional until their server credentials and provider settings are configured.
- The application represents one property per installation. It does not include multi-tenant workspace provisioning or SaaS billing.
- Payment records are staff-entered ledger records for offline or externally processed transactions. They do not confirm processor settlement and do not initiate charges or refunds.
- Analytics identifiers are pseudonymous, not authenticated identities. Optional event collection is consent-gated.
- The default property profile and its content are fictional. Replace illustrative claims with verified client-owned details before a live launch.

## Author and source

The application was designed and developed by [Zain Shah](https://github.com/zainshah3464/Zain-Serenity). Use the [developer's project repository](https://github.com/zainshah3464/Zain-Serenity) as the source entry point.

## License

MIT. See the repository root [LICENSE](../LICENSE).
