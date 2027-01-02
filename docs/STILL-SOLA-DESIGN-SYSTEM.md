# STILL / SOLA — Application Design System

**Application:** Zain's Serenity  
**Brand identity:** STILL  
**Visual direction:** SOLA — Editorial luxury. Digital precision.

The public and admin interfaces use the STILL identity and SOLA visual language. The repository contains the supplied wordmark, animated line, loader, sunrise and PWA icon assets. Use the provided logo lockups rather than approximating or redrawing the identity.

## Approved palette

| Token | Hex | Application use |
|---|---:|---|
| Forest Ink | `#17211B` | Main text, buttons and wordmark |
| Warm Paper | `#F1EFE6` | Primary canvas |
| Soft Surface | `#FBFAF5` | Elevated panels |
| Paper Muted | `#E8E7DC` | Secondary surfaces |
| Volt Citron | `#D9FB62` | Primary action and selected states |
| Clay Coral | `#E47A5F` | Restrained secondary accent |
| Moss Mineral | `#A8B2A4` | Supporting details |
| Muted Ink | `#58635A` | Secondary text |
| Deep Forest | `#0E1510` | Dark surfaces |
| Deep Forest 2 | `#223129` | Dark elevated surfaces |
| Line | `#D9DED3` | Borders and dividers |

The semantic tokens and compatibility mappings live in `src/app/globals.css`; admin workspace tokens and shell rules live in `src/app/admin/admin-shell.css`.

## Typography
- Display: system serif stack led by Georgia and Iowan Old Style.
- Interface: system sans-serif stack.
- Metadata: system monospace stack.

The core editorial UI uses system fonts and does not require a remote font provider.

## Motion and accessibility
- STILL animated SVGs provide line-reveal, loader and sunrise variants.
- Framer Motion supports restrained page reveals, hover responses and state transitions.
- Hero video uses deferred source loading and respects reduced-motion/data-saver preferences.
- Interactive elements must retain keyboard focus visibility and readable contrast.
- Honor `prefers-reduced-motion` for decorative motion and transitions.

## Theme behavior

The root theme contract is `html[data-theme="light"]` / `html[data-theme="dark"]`. The `still-theme` local-storage preference and existing ThemeToggle keep public and admin theme selection consistent. Do not add a second theme persistence mechanism or let OS preference override a saved user choice.

## Asset map
- `public/brand/still-horizontal-light.svg` and `still-horizontal-reverse.svg`: wordmark variants.
- `public/brand/still-animated-line-horizontal.svg` and reverse: animated line lockups.
- `public/brand/still-animated-loader-horizontal.svg` and reverse: loader variants.
- `public/brand/still-animated-sunrise-horizontal.svg`: sunrise animation.
- `public/brand/favicon-light.svg`, `favicon-dark.svg`, `apple-touch-icon.png`: browser icons.
- `public/brand/still-pwa-icon.svg`, `still-pwa-maskable.svg` and PNG exports: PWA icons.
- `src/app/globals.css`: public tokens and shared foundation.
- `src/app/admin/admin-shell.css`: admin shell foundation.
- `src/components/ThemeToggle.tsx`: persisted theme selection.

## Page and feature boundaries

This is a single-property Next.js Node.js application. Visual design changes must preserve route handlers, MongoDB models, authentication, booking transitions, availability, email, payment ledger, messaging, moderation and admin authorization. Fictional property details and metrics must not be represented as verified real-world facts.
