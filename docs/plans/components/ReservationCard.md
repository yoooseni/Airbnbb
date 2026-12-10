---
kind: component
component: ReservationCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=767-348&m=dev
facts_complete: true
open_questions: 0
---

# ReservationCard — Component plan

## 1. Request

- Task: Build a reservation card from Figma node 767:348 (Callout, 361×165)
- Figma: node 767:348, read earlier
- Tokens: src/tokens/tokens.css (current)
- Used by: Home page reservations section

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Role | Horizontal card showing a reservation | Thumbnail left + text stack right | — |
| Clickable | Card is clickable in sample | Display-only for now, no navigation | Chosen in chat |

## 3. Existing parts

- No existing DS component matches this layout
- Files: `src/components/ReservationCard/ReservationCard.tsx`, `ReservationCard.css`, `ReservationCard.stories.tsx`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Card container | — | — | base | none — drawn inside this part | confirmed |
| Thumbnail | — | — | base | none — drawn inside this part | confirmed |
| Text stack | — | — | base | none — drawn inside this part | confirmed |

## 5. Layout and tokens

- Root: `border: var(--border-width-thin) solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-bg); padding: calc(var(--spacing) * 5);`
- Thumbnail: `border-radius: var(--radius-md); background: var(--color-surface-raised);`
- Status text: `color: var(--color-primary-02); font-size: var(--text-type-mirco-text-10pt-semibold);`
- Title: `font-size: var(--text-type-body-copy-14pt-semibold); color: var(--color-text);`
- Code: `font-size: var(--text-type-body-copy-12pt-regular); color: var(--color-text-secondary);`

## 6. Stories

- Default: renders with sample data
