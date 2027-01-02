# Style Ownership and Page Composition

The application keeps page-owned presentation beside the page or component that renders it. Shared CSS provides design tokens and genuinely reusable foundations; route composition remains local to its visual owner.

## Shared foundations

- `src/app/globals.css`: Tailwind import, STILL / SOLA semantic tokens, light/dark theme variables, reset, accessibility defaults and shared public primitives.
- `src/app/admin/admin-shell.css`: admin-only theme tokens, workspace boundaries and controls shared by the protected admin layout.

These files are intentionally shared. Do not place route-specific page geometry or unique compositions in them.

## Page and component styles

- Each route owns page-specific visual rules in its `page.tsx` or primary TSX component.
- Reusable UI components own their component-specific styles in their TSX or established component stylesheet.
- Keep new visual rules beside the component that owns the behavior and structure.
- Share a style only when multiple routes genuinely use the same component or primitive.
- Do not introduce a universal one-size-fits-all page stylesheet for unrelated routes.

The App Router tree uses `StyledJsxRegistry` so colocated Styled JSX is collected during server rendering and navigation. A `<style jsx global>` declaration is still global CSS; the registry does not automatically scope selectors.

## Theme and accessibility

Preserve `html[data-theme="light|dark"]` and the `still-theme` local-storage contract. Use the semantic tokens in `globals.css` and admin tokens in `admin-shell.css`.

Every interaction must retain keyboard focus visibility, sufficient contrast and reduced-motion support. Fix overflow at the actual component or provide a local scroll container for wide tables; avoid global overflow rules on page roots.

## Before changing a page

1. Identify the route and the exact TSX component that renders it.
2. Preserve its structure, interactions, server/client boundary and business logic.
3. Add page-owned presentation to that route/component.
4. Check light and dark themes, mobile/tablet/desktop widths, focus states and reduced motion.
5. Update route and design documentation when the actual implementation changes.

Third-party stylesheets remain imported by the component that uses the dependency.
