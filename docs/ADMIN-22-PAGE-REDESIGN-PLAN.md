# Property Administration Workspace — Design and Engineering Reference

## Scope

The application provides 22 protected property-administration workspaces and a separate admin sign-in route. The screens are focused on a single property's operating needs; they are not a multi-tenant SaaS command center.

## Screen inventory

| Workspace | Route | Primary responsibility |
|---|---|---|
| Dashboard | `/admin` | Property operating snapshot and recent activity |
| Overview | `/admin/overview` | Consolidated operational context |
| Analytics | `/admin/analytics` | Consent-based traffic and event summaries |
| Audit history | `/admin/audit-logs` | Staff action records |
| Bookings | `/admin/bookings` | Reservation list, search and lifecycle actions |
| Booking detail | `/admin/bookings/[id]` | Guest, room, price snapshot, ledger and conversation |
| Cancellations | `/admin/cancellations` | Cancellation request review |
| Demo | `/admin/demo` | Guided demonstration of the product |
| Email activity | `/admin/emails` | Tracked SMTP attempts and safe failure summaries |
| Enquiries | `/admin/enquiries` | Contact submissions and follow-up status |
| Gallery | `/admin/gallery` | Property media management |
| Housekeeping | `/admin/housekeeping` | Cleaning, inspection and maintenance tasks |
| Messages | `/admin/messages` | Booking-scoped guest conversations |
| Payments | `/admin/payments` | Staff-entered offline/external ledger records |
| Reports | `/admin/reports` | Operational summaries and CSV export |
| Reviews | `/admin/reviews` | Review moderation |
| Rooms | `/admin/rooms` | Room inventory and readiness |
| New room | `/admin/rooms/new` | Room creation |
| Edit room | `/admin/rooms/[id]/edit` | Room configuration |
| Settings | `/admin/settings` | Property identity and operating configuration |
| Users | `/admin/users` | Guest account administration |
| Visitors | `/admin/visitors` | Pseudonymous visitor/session summaries |

The separate sign-in route is `/admin/login`.

## Non-negotiable engineering boundaries

- Preserve API paths, request/response contracts, MongoDB models and indexes, authentication and authorization checks.
- Keep this a single-property application.
- Do not describe the manual payment ledger as a payment gateway or automatic refund system.
- Keep the Node.js / Next.js deployment model and MIT license.
- Redesign actual React pages and components; do not replace functional workspaces with static mockups.
- Keep page-specific composition and styling with the owning page/component.
- Check both themes, keyboard focus, reduced motion, loading/empty/error/success states and responsive widths.
- Do not use a global selector layer to flatten every screen into one generic dashboard pattern.

## Shared shell and page ownership

The protected layout owns the admin session gate, navigation, topbar and workspace frame. Each page owns its unique data presentation, filters, charts, forms, detail hierarchy and action placement. Shared foundations are limited to design tokens, accessibility behavior and genuinely reusable low-level controls.

See [Style Ownership](./STYLE-OWNERSHIP.md), [STILL / SOLA Design System](./STILL-SOLA-DESIGN-SYSTEM.md) and [UI Implementation Reference](./STILL-SOLA-UI-UX-AUDIT.md).

## Verification checklist

1. Confirm every route remains reachable only under the protected admin layout.
2. Verify every API operation independently enforces administrator access.
3. Preserve all existing data operations and confirmation flows.
4. Check light/dark theme contrast and saved-theme behavior.
5. Check 320px mobile through wide desktop, including table overflow and dialogs.
6. Check keyboard navigation, focus indicators and reduced motion.
7. Exercise loading, empty, error and success states.
8. Run unit tests, typecheck, lint review, production build and browser workflows.
9. Review actual screenshots and deployed preview before claiming visual sign-off.

## Capability boundaries

The workspace does not provision tenants, process payments, issue automatic refunds or provide offline admin mutations. Visitors are pseudonymous analytics sessions, not identified people. Property and booking content in the showcase is illustrative.
