# STILL / SOLA — UI Implementation and Route Reference

## Purpose

This document records the current presentation architecture and route ownership for the guest experience and protected property workspaces. It is a source-oriented implementation guide, not a claim that every route has received manual visual sign-off at every viewport.

## Application foundations

- Next.js App Router, React and TypeScript provide the application structure.
- `src/app/layout.tsx` owns root composition and the public layout wrapper.
- `src/components/PublicLayoutWrapper.tsx` controls the public navigation/footer frame and omits it for admin routes.
- `src/app/admin/(private)/layout.tsx` owns the protected admin shell.
- `src/app/admin/(public)/layout.tsx` provides the separate admin sign-in frame.
- The theme contract is `html[data-theme="light|dark"]` with `localStorage["still-theme"]`.
- `StyledJsxRegistry` is retained for route/component colocated styles. A `<style jsx global>` selector remains global and must be reviewed accordingly.

## Guest route inventory

| URL | Primary owner |
|---|---|
| `/` | Home page and STILL / SOLA hero/sections |
| `/about` | About story content |
| `/rooms` | Room discovery and filters |
| `/rooms/[id]` | Room detail, media, amenities, reviews and 3D viewer |
| `/booking` | Reservation form and flow |
| `/gallery` | Property gallery |
| `/contact` | Contact and enquiry form |
| `/login`, `/register` | Guest authentication |
| `/forgot-password`, `/reset-password` | Account recovery |
| `/my-bookings` | Guest reservation list |
| `/my-bookings/[id]` | Guest booking detail and conversation |
| `/my-bookings/[id]/voucher` | Reservation voucher |
| `/privacy`, `/terms`, `/cookie-preferences` | Legal and consent interfaces |

## Admin route inventory

The protected admin area has 22 workspaces plus the separate sign-in route:

`/admin`, `/admin/overview`, `/admin/analytics`, `/admin/audit-logs`, `/admin/bookings`, `/admin/bookings/[id]`, `/admin/cancellations`, `/admin/demo`, `/admin/emails`, `/admin/enquiries`, `/admin/gallery`, `/admin/housekeeping`, `/admin/messages`, `/admin/payments`, `/admin/reports`, `/admin/reviews`, `/admin/rooms`, `/admin/rooms/new`, `/admin/rooms/[id]/edit`, `/admin/settings`, `/admin/users`, `/admin/visitors`.

The sign-in route is `/admin/login`.

## Visual ownership rules

- `src/app/globals.css` owns semantic public tokens, reset and shared public primitives.
- `src/app/admin/admin-shell.css` owns admin shell tokens and shared shell controls.
- Page-specific composition belongs to its route's `page.tsx` or primary TSX component.
- Reusable components own their own visual behavior.
- Avoid generic global card, heading, table and button rules that erase route-level hierarchy.
- Preserve the existing STILL / SOLA palette and saved theme contract.
- Keep layout and interaction responsive without globally hiding overflow.

## Review matrix

| Dimension | Required review |
|---|---|
| Theme | Light and dark with saved preference |
| Width | 320px, 375px, tablet and desktop |
| Interaction | Keyboard, focus, hover, touch and reduced motion |
| Data state | Loading, empty, validation, failure and success |
| Overlays | Dialogs, menus, datepicker portals and toasts |
| Integrity | API calls, access checks, booking/payment operations unchanged |

A production build or screenshot capture alone is not a complete visual sign-off. Record the actual route, viewport, theme and state that were reviewed.
