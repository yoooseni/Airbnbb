---
kind: component
component: SiteFooter
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=389-2752&m=dev
facts_complete: true
open_questions: 0
---

# SiteFooter — Component plan

## 1. Request

- Task: Build the site footer from Figma (node 389-2752 footer area)
- Inspiration section with tabs + 6-col place grid, 3-col sitemap links, bottom legal bar
- Used by: Home page footer

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Role | Site footer | Inspiration + sitemap + legal bar | Confirmed in chat |
| Inspiration tabs | 8 tabs with underline active state | Display-only tab switching | Confirmed in chat |
| Place grid | 6-column city/rental-type pairs | Links (display-only for now) | Confirmed in chat |

## 3. Existing parts

- No existing DS component matches this composite layout
- Files: `src/components/SiteFooter/SiteFooter.tsx`, `SiteFooter.css`, `SiteFooter.stories.tsx`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Inspiration section | — | — | base | none — drawn inside this part | confirmed |
| Sitemap links | — | — | base | none — drawn inside this part | confirmed |
| Legal bar | — | — | base | none — drawn inside this part | confirmed |

## 5. Layout and tokens

- Root: `background: var(--color-surface); border-top: var(--border-width-thin) solid var(--color-border);`
- Inspiration heading: `font-size: var(--text-title); font-weight: var(--font-weight-bold); color: var(--color-text);`
- Tab bar: `border-bottom: var(--border-width-thin) solid var(--color-border);`
- Active tab: `color: var(--color-text); font-weight: var(--font-weight-type-body-copy-14pt-semibold); border-bottom-color: var(--color-shade-02);`
- Inactive tab: `color: var(--color-text-secondary);`
- Place city: `font-size: var(--text-type-body-copy-14pt-regular); font-weight: var(--font-weight-type-body-copy-14pt-semibold); color: var(--color-text);`
- Place type: `font-size: var(--text-type-body-copy-14pt-regular); color: var(--color-text-secondary);`
- Sitemap heading: `font-size: var(--text-type-body-copy-14pt-regular); font-weight: var(--font-weight-type-body-copy-14pt-semibold);`
- Sitemap links: `font-size: var(--text-type-body-copy-14pt-regular); color: var(--color-text-secondary);`
- Legal text: `font-size: var(--text-type-body-copy-14pt-regular); color: var(--color-text-secondary);`

## 6. Stories

- Default: renders with sample inspiration tabs, place grid, sitemap links, and legal bar
