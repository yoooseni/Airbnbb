---
kind: component
component: AirbnbLogo
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=418-3087&m=dev
facts_complete: true
open_questions: 0
---

# AirbnbLogo — Component plan

## 1. Request

- Task: Build the Airbnb logo from Figma node 418:3087 (102×32)
- Figma: node 418:3087, read earlier, cached
- Tokens: src/tokens/tokens.css (current)
- Used by: Home page header (left side)

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Role | Airbnb brand logo, 102×32 | Decorative image linking to home page | — |
| Clickable | Logo links to home | Wrap in Link or make it a clickable img | — |
| Colors | Raster image (PNG in SVG wrapper) — no vector paths | Use the provided SVG file as-is from public/ | — |

## 3. Existing parts

- No existing DS component matches a brand logo
- The logo is a raster image, not built from DS tokens
- Uses: Link (to wrap the logo as a home page link)
- Files: `src/components/AirbnbLogo/AirbnbLogo.tsx`, `AirbnbLogo.css`, `AirbnbLogo.stories.tsx`
- Asset: `public/airbnb-logo.svg` (already copied from user's ~/Downloads/airbnb-logo.svg)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo image (imgAirbnbLogo) | — | — | base | none — raster image from public/airbnb-logo.svg | confirmed |
| Home link wrapper | — | — | base | Link { href="/" } | confirmed |

## 5. Layout and tokens

- Root: `display: inline-flex; align-items: center;`
- Image: `width: 102px; height: 32px;` (base size from Figma)
- No color tokens needed (raster image has its own colors)
- The logo is a decorative brand asset, not themed

## 6. Stories

- Default: renders the logo at 102×32
- No variants (single state from Figma)
