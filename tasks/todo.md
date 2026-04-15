# Feature Roadmap

## Current Focus

- [x] Phase 1: Analytics event foundation
- [x] Phase 2: Owner analytics summary dashboard
- [ ] Phase 3: Conversion analytics drill-down
- [x] Phase 5: Customer share + save flows
- [x] TanStack Query migration: provider, public data hooks, billing, dashboard menu list
- [x] TanStack Query migration: dashboard QR, upload, shop settings, menu detail

## Phase 1 Spec

- [x] Add an append-only analytics events table in Supabase
- [x] Add a server API endpoint to ingest validated public events
- [x] Track `catalog_view` on public menu load
- [x] Add QR attribution by appending a source param to generated QR URLs
- [x] Track public actions: phone click, maps click, Instagram click, UPI expand, UPI pay click
- [x] Track search usage with debouncing and minimal metadata
- [x] Add a lightweight owner analytics card for the last 7 days
- [x] Verify build, lints, and basic event flow

## Review Notes

- Added `catalog_events` migration with owner-safe read access and a `get_shop_analytics_summary` SQL function.
- Added `/api/analytics/event` with validated server-side ingestion using the service-role client.
- Instrumented public menu views, QR attribution, search, item taps, contact taps, and UPI interactions.
- Added a lightweight analytics summary card to the dashboard overview.
- Added public `Share catalog` and `Copy link` actions on the public catalog, using native share when available and clipboard fallback otherwise.
- Shared links now use `?ref=share`, so visits from shared links are attributed in the existing analytics source flow.
- Migrated `dashboard/qr`, `dashboard/menu/upload`, `dashboard/shop`, and `dashboard/menu/[menuId]` to TanStack Query-backed loading with cache-aware refresh flows.
- Added shared dashboard query helpers for owned-shop lookups, QR generation, and menu detail loading so the remaining slices can follow the same pattern.
- `npm run build` passes.
- `npm run lint` still reports unrelated pre-existing issues in other files, not from this analytics work.

