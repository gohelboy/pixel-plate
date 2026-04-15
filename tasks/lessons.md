# Lessons

## URL and Redirect Safety

- Never rely on `localhost` defaults for production-facing redirects or email links.
- Prefer request-derived origins or a canonical app URL env fallback for public URLs.

## Responsive UI Controls

- Do not place important controls with absolute positioning over dynamic titles or text blocks.
- Reserve layout space for tappable actions in the normal document flow, especially on mobile.

## Theme Consistency

- Reuse existing shop-level theme data (`theme_color`, `--shop-accent`) for new UI surfaces instead of introducing hardcoded accent colors.

## Analytics Rollouts

- Start with a small, consistent event taxonomy and a server-side ingestion path.
- Keep public analytics append-only, validate payloads strictly, and expose owner metrics through aggregated queries instead of raw client logic.
- In React client components, keep all hooks declared before any loading/error early returns. Put conditions inside `useEffect`/`useCallback` bodies instead of placing hooks after conditional exits.

## JSX Literal Safety

- When showing placeholder tokens like `{{shop_name}}` in JSX text, render them as string literals, not bare template/interpolation syntax, or React will try to evaluate them as variables.

## Product Scope Discipline

- Keep new feature slices small and validate user appetite early. If the user rejects a feature direction, remove it cleanly from UI, validation, analytics, and schema instead of leaving partial traces behind.
- Match the requested UI simplicity. If the user wants a direct inline action, avoid introducing an extra component abstraction unless it clearly solves a real reuse or maintenance problem.
- For mobile Web Share flows, do not over-gate `navigator.share()` behind `navigator.canShare()` for simple text/url payloads. Prefer trying native share first when available, then fall back to copy only on actual failure.
- When a user asks to move a control “next to” another element, prefer integrating it into the same compact row instead of leaving it in a separate block below.
- For architecture migrations, avoid all-at-once rewrites when the codebase mixes server components, client-side fetches, API routes, and subscriptions. Plan a phased rollout with clear boundaries first.

## Migration Constraint Tightening

- Before re-adding a stricter `CHECK` constraint, clean up legacy rows that still use removed values. For Postgres migrations, prefer: drop old constraint, delete/update violating rows, add the new constraint as `NOT VALID`, then `VALIDATE CONSTRAINT`.
