# Product Roadmap and Delivery Priorities

**Product:** Zain's Serenity  
**Product boundary:** Single-property hospitality website and property-operations application  
**Planning basis:** January 2027 source review  
**Status:** Evidence-led plan, not a release promise. A roadmap item is not considered delivered until its acceptance evidence is recorded.

## 1. Product direction and constraints

The product connects a guest's discovery and reservation journey with the daily work of operating one property. The intended direction is reliable front-desk operations, clear guest communication, maintainable administration and privacy-aware insight—not an expansion into a marketplace or platform SaaS.

One installation represents one property configuration and one MongoDB database. The existing model does not provide tenant provisioning, subscriptions, cross-property inventory, OTA/channel-manager synchronization or platform billing. New work must preserve that boundary unless a separately funded architecture decision explicitly replaces it.

### Non-negotiable engineering principles

1. **Server authority:** price, room ownership, booking status, permissions and private data are validated at the server boundary.
2. **Reservation integrity:** concurrent requests and retries must not create conflicting stays or duplicate operational follow-up.
3. **Privacy minimization:** guest data and pseudonymous analytics remain separate; only the minimum necessary data is retained.
4. **Operational honesty:** a manual ledger entry is not payment processing; an SMTP attempt is not inbox delivery; analytics visitors are not verified guests.
5. **Progressive delivery:** code completion, provider acceptance, deployment readiness and property-owner acceptance are separate states.
6. **Traceable change:** every meaningful feature has tests, documentation, owner, rollback consideration and observable acceptance criteria.

## 2. Current implementation baseline

These counts describe the inspected source inventory. They are not production-readiness or customer-acceptance claims.

| Capability | Current baseline | Boundary |
|---|---|---|
| Guest experience | 17 guest-facing page routes. | Browser-submitted totals and identity claims are never authoritative. |
| Property operations | 22 protected admin workspaces plus a separate login route. | Hiding a page or navigation item is not authorization. |
| HTTP surface | 44 same-origin API route-handler files. | No separately deployed backend service. |
| Persistence | 15 Mongoose domain models. | One property per installation/database. |
| Reservation integrity | Server-side validation, per-room short-lived lease, availability check and price snapshot. | Lease reduces request races; it is not a distributed inventory ledger. |
| Recovery and audit | Idempotent checkout follow-up for housekeeping/audit records. | Retries must not duplicate logical records. |
| Payment records | Manually entered external/offline ledger activity. | No processor charge, settlement, transfer or automatic refund. |
| Measurement | Consent-gated pseudonymous first-party analytics. | No raw IP, guest identity graph or message-body analytics. |
| Offline behavior | Safe static assets and generic offline fallback. | No offline booking creation or authenticated/admin/API caching. |
| Quality pipeline | Unit tests, type-check, lint, dependency audit, production build and Playwright. | A successful run on the exact release SHA is required evidence. |

## 3. Priority sequence

### P0 — Release assurance, security and recoverability

**Outcome:** each release can be tied to a fully tested commit and recovered from a known failure.

**Work**
- Preserve cross-guest denial tests for booking detail, voucher, invoice and booking conversations.
- Preserve role-denial tests for every protected admin page and API mutation.
- Exercise concurrent reservations for the same room/date range against the CI MongoDB major version.
- Exercise checkout success, partial failure and retry; ensure housekeeping and audit entries are created exactly once.
- Verify operational indexes are present and installation is repeatable.
- Keep production dependency auditing and lockfile-based installation blocking.
- Restore a database backup into an isolated environment and record the outcome, recovery point and owner.
- Keep preview and production databases, mail credentials, OAuth callbacks and signing secrets separate.

**Acceptance evidence**
- CI is green for the exact source SHA.
- Playwright demonstrates guest ownership and admin role boundaries.
- Concurrency and retry tests prove no duplicate or overlapping committed reservation state.
- A release record identifies the commit, CI run, deployment target and rollback owner.
- A restore exercise has an owner, date and recorded result.

### P1 — Property operations and service continuity

**Outcome:** staff can see what needs attention, complete core stay operations and recover when an external provider fails.

**Work**
- Validate the booking inbox, unread indicators, pagination and staff hand-off against a realistic front-desk workflow.
- Walk housekeeping through assignment, due date, room-readiness blocking, inspection and maintenance states.
- Clarify cancellation request, decision and external refund recording so each state has one accountable actor.
- Ensure email activity distinguishes attempted, accepted, failed and manually retried delivery.
- Design email retry only with bounded attempts, idempotency, recipient privacy, authorization and duplicate-send handling.
- Validate report filters and CSV columns with actual staff; omit unnecessary guest details.
- Define an operational owner and failure procedure for database, SMTP, media, OAuth and analytics integrations.
- Document guest-data correction, retention, export and deletion procedures.

**Acceptance evidence**
- A staff walkthrough completes booking-to-checkout and housekeeping without manual database edits.
- Notification failure does not erase a saved booking or enquiry.
- Ledger entries remain attributable to a booking and clearly distinguish external payment/refund records from application state.
- Reports reconcile to source data and expose only the minimum staff-required fields.
- Each enabled external integration has a named operator and a tested recovery procedure.

### P2 — Accessibility, responsiveness and performance

**Outcome:** public and admin workflows remain understandable on small screens, keyboard-only navigation and reduced-motion settings.

**Work**
- Test representative guest and admin pages at 320, 360, 768, 1024, 1440 and wide desktop widths.
- Verify no page-level horizontal overflow, clipped dialogs, inaccessible menus or hidden primary actions.
- Audit keyboard order, focus visibility, modal focus management, form labels and live error/status announcements.
- Check contrast in both saved light and dark themes and preserve the explicit user-selected theme.
- Respect reduced-motion preferences for hero media, loaders, transitions and carousels.
- Measure image/video payloads, 3D viewer chunks, font loading and route-specific JavaScript.
- Defer non-critical 3D/media work until requested and retain a useful static fallback.
- Keep page-specific layout and styling close to the route/component that owns it.

**Acceptance evidence**
- Browser captures and tests cover loading, empty, error and success states at narrow and desktop widths.
- Keyboard and reduced-motion walkthroughs are recorded for representative guest and admin flows.
- Route-level performance budgets and regression thresholds are agreed before enforcement.

### P3 — Owner-led product improvements

**Outcome:** follow-on features solve verified operating needs rather than adding speculative platform scope.

**Candidate work (requires owner validation)**
- Staff notification preferences, only after the settings model, consent, delivery and audit requirements are agreed.
- Improved report export and saved operational filters after staff workflows are observed.
- Better room-readiness and housekeeping summaries after task ownership and status semantics are validated.
- Guest-facing policy/help content improvements based on support enquiries and cancellation reasons.
- Email retry tooling only after the P1 safety and idempotency design is approved.
- Additional language support only after translations, content review and complete RTL layout testing are available.

Each candidate needs a named business owner, problem statement, expected operational outcome, data/security impact, implementation estimate and a measurable acceptance test before it enters a committed release.

## 4. Dependency and sequencing rules

| Dependency | Must be true before dependent work starts |
|---|---|
| Authentication / authorization | Route-level sessions, owner checks, role checks and cross-account denial tests exist. |
| Reservation changes | Date/time rules, availability concurrency, pricing snapshot and retry semantics are specified. |
| New persistent model | Schema, indexes, migration compatibility, retention and export/deletion behavior are documented. |
| New external integration | Credential owner, failure mode, timeout/retry policy, privacy boundary and environment-specific test are defined. |
| Analytics/report additions | Consent behavior, minimization, retention and role access are verified. |
| Offline/PWA changes | Cache allowlist and private-data exclusions are tested after authenticated navigation and app update. |
| Release | Exact SHA passes CI; preview, backup/restore, provider checks and rollback owner are recorded. |

## 5. Explicitly outside current scope

These are not implied deliverables and must not be represented as existing capabilities:

- Multi-tenant SaaS, tenant provisioning, property switching or platform subscriptions/billing.
- Marketplace discovery, OTA distribution, channel-manager synchronization or shared inventory.
- Card capture, payment gateway, payout, processor settlement or automated refund execution.
- Offline reservation creation or offline admin mutations.
- Cross-device visitor identity resolution, person-level tracking or guest profiling.
- Replacement of the documented Node.js/Vercel deployment with a Worker runtime.
- Paid third-party providers without an approved need, budget and operational owner.

## 6. Release readiness and definition of done

A roadmap item is complete only when all relevant conditions hold:

- The user problem and owner are documented.
- Permissions and server-side validation enforce the intended boundary.
- Data shape, indexes, retention and failure/retry behavior are specified.
- Accessible loading, empty, error, success and destructive-action states exist.
- Automated tests cover meaningful positive and negative paths.
- Relevant browser, integration and concurrency checks pass.
- Documentation, diagrams and handoff instructions match the implementation.
- Deployment/provider configuration and rollback implications are known.
- Evidence is attached to the exact release commit.

## 7. Review cadence and accountability

The roadmap should be reviewed at each release and whenever property-owner feedback, a security finding, a provider change or operational incident changes priorities.

| Role | Accountability |
|---|---|
| Property owner / product sponsor | Confirms real operating problem, policy, content, priorities and acceptance. |
| Product/design owner | Defines workflow, accessibility, information hierarchy and user-facing acceptance states. |
| Engineering owner | Defines architecture, permissions, schema/index changes, tests, migration and rollback. |
| Release/operations owner | Confirms secrets, database backup/restore, provider configuration, monitoring and deployed SHA. |
| Incoming developer | Updates source maps, docs, tests and known limitations with every accepted change. |

A priority change should record why it changed, the risk accepted and which work moved. This roadmap intentionally contains no unsupported delivery dates.
