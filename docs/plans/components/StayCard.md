---
kind: component
component: StayCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=424-10613&m=dev
facts_complete: true
open_questions: 0
---

# StayCard — Component plan

## 1. Request

- Task: Build a stay listing card from Figma node 424:10613 (Card Group)
- Square image area with heart button + carousel dots, text below with city/rating/location/dates/price
- Used by: Home page "Stay in Seoul" section

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Role | Property listing card | Image + text layout matching Figma | Confirmed in chat |
| Heart button | Toggle favorite | Display-only, no state persistence | Confirmed in chat |
| Carousel dots | 5 dots at bottom of image | Display-only, no navigation | Confirmed in chat |

## 3. Existing parts

- No existing DS component matches this layout
- Files: `src/components/StayCard/StayCard.tsx`, `StayCard.css`, `StayCard.stories.tsx`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Image area | — | — | base | none — drawn inside this part | confirmed |
| Heart button | — | — | base | none — drawn inside this part | confirmed |
| Carousel dots | — | — | base | none — drawn inside this part | confirmed |
| Text content | — | — | base | none — drawn inside this part | confirmed |

## 5. Layout and tokens

- Root: `font-family: var(--font-sans); cursor: pointer;`
- Image: `aspect-ratio: 1/1; border-radius: var(--radius-lg); background: var(--color-neutral-05);`
- Heart: `color: var(--color-shade-01);` active: `color: var(--color-primary-02);`
- City: `font-size: var(--text-type-body-copy-16pt-regular); font-weight: var(--font-weight-type-body-copy-16pt-semibold); color: var(--color-text);`
- Rating: `font-size: var(--text-type-body-copy-14pt-regular); color: var(--color-text);`
- Location/dates: `font-size: var(--text-type-body-copy-14pt-regular); color: var(--color-text-secondary);`
- Price: `font-size: var(--text-type-body-copy-16pt-regular); color: var(--color-text);`

## 6. Stories

- Default: renders with sample listing data
