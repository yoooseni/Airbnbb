---
kind: component
component: HeroBanner
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=418-8303&m=dev
facts_complete: true
open_questions: 0
---

# HeroBanner — Component plan

## 1. Request

- Task: Build the hero section from Figma (node 389-2752 hero area)
- Full-width banner with dark background, title, category icon tabs, pill search bar
- Used by: Home page hero section

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Role | Hero banner at top of home page | Dark background + white title + icon tabs + search pill | Confirmed in chat |
| Search bar | 4-field pill shape | Where / Check in / Check out / Who + coral search button | Confirmed in chat |
| Clickable | Search button shows toast in sample | Display-only for now, no navigation | Confirmed in chat |

## 3. Existing parts

- No existing DS component matches this composite layout
- Files: `src/components/HeroBanner/HeroBanner.tsx`, `HeroBanner.css`, `HeroBanner.stories.tsx`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Category tabs | — | — | base | ContentSwitcher { items, defaultValue, onValueChange } | confirmed |
| Search pill | — | — | base | none — drawn inside this part from the Figma layout | confirmed |
| Background overlay | — | — | base | none — drawn inside this part from the Figma layout | confirmed |

## 5. Layout and tokens

- Root: `background: var(--color-shade-02); min-height: calc(var(--spacing) * 105);`
- Overlay: `background: linear-gradient(var(--color-shade-02), var(--color-neutral-08)); opacity: 0.6;`
- Title: `font-size: calc(var(--spacing) * 8); font-weight: var(--font-weight-bold); color: var(--color-shade-01);`
- Search pill: `background: var(--color-shade-01); border-radius: var(--radius-full); box-shadow: var(--shadow-lg);`
- Search button: `background: var(--color-primary-02); border-radius: var(--radius-full);`
- Dividers: `background: var(--color-border);`
- Field labels: `font-size: var(--text-type-mirco-text-10pt-semibold); color: var(--color-text);`
- Field inputs: `font-size: var(--text-type-body-copy-14pt-regular); color: var(--color-text);`

## 6. Stories

- Default: renders with title, 5 category tabs (with icon SVGs), and search pill
