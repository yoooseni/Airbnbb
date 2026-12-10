---
kind: component
component: Login
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=418-3086&m=dev
facts_complete: true
open_questions: 0
---

# Login — Component plan

## 1. Request

- Task: Build the Login header group from Figma node 418:3086 (249×38)
- Figma: node 418:3086, read just now, cached
- Tokens: src/tokens/tokens.css (current)
- Used by: Home page header (right side)

## 2. Role and interpretation

| Item | Facts | AI interpretation | User decision |
|---|---|---|---|
| Role | Horizontal group: "Become a Host" link + globe icon + menu/avatar button | Navigation login area | — |
| Clickable areas | "Become a Host" is a link; globe and menu are buttons | 3 interactive elements | — |
| Keyboard/focus | Each element is independently focusable | Tab order: link → globe → menu | — |

## 3. Existing parts

- No existing DS component matches this composite layout
- Uses: Link (for "Become a Host"), Icon (for globe SVG)
- The menu+avatar button is custom (no kit part for a pill button with embedded avatar)
- Files: `src/components/Login/Login.tsx`, `Login.css`, `Login.stories.tsx`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| "Become a Host" text | — | — | base | Link { variant="default" } | confirmed |
| Globe icon | — | — | base | none — drawn inside this part from the Figma SVG | confirmed |
| Menu button (hamburger) | — | — | base | none — drawn inside this part from the Figma SVG | confirmed |
| Avatar circle | — | — | base | none — drawn inside this part from the Figma SVG | confirmed |
| Notification dot | — | — | base | none — drawn inside this part from the Figma SVG | confirmed |

## 5. Layout and tokens

- Root: `display: flex; align-items: center; gap: var(--spacing);`
- "Become a Host": `font-size: var(--text-type-body-copy-14pt-semibold); font-weight: var(--font-weight-type-body-copy-14pt-semibold); color: var(--color-text);`
- Globe: 16×16 inline SVG, `color: var(--color-text);`
- Menu button: `width: 81px; height: 38px; border-radius: var(--radius-full); border: var(--border-width-thin) solid var(--color-border); background: var(--color-bg);`
- Avatar: 30×30 circle, `background: var(--color-neutral-07);`
- Notification dot: 10×10 circle, `background: var(--color-primary-02); border: 2px solid var(--color-bg);`
- All colors from design tokens, no hardcoded hex values

## 6. Stories

- Default: renders the full Login group
- No variants (single state from Figma)
