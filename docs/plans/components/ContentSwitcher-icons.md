---
kind: component
component: ContentSwitcher
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=418-8303&m=dev
facts_complete: true
open_questions: 0
---

# ContentSwitcher — Icon tabs extension

## 1. Request

- Task: Extend ContentSwitcher to support icon card items (Figma node 418:8303, Tab group)
- Change scope: Add optional `iconSrc` to ContentSwitcherOption; when present, render icon image + label instead of text-only
- Consumer: Home page hero section (service tabs)
- No changes to existing text-only behavior (backward compatible)

## 2. Changes

| Item | Current | New |
|---|---|---|
| ContentSwitcherOption | `{ id, label, disabled? }` | `{ id, label, disabled?, iconSrc? }` |
| Rendering (no iconSrc) | Text button | Unchanged |
| Rendering (with iconSrc) | — | Icon image + label below, vertical card layout |
| CSS modifier | — | `.ds-contentswitcher--icons` for card layout |

## 3. Token usage

- Icon card: `border-radius: var(--radius-lg)` (12px), `background: var(--color-bg)`
- Active card: `border-bottom: calc(var(--spacing) * 0.5) solid var(--color-shade-02)`
- Icon image: `width: calc(var(--spacing) * 12)`, `height: calc(var(--spacing) * 12)` (48px)
- Label: `font-size: var(--text-type-body-copy-12pt-regular)`, `color: var(--color-text-secondary)`
- Active label: `color: var(--color-text)`, `font-weight: var(--font-weight-type-body-copy-14pt-semibold)`

## 4. Nested parts

No new nested parts. Uses existing `<img>` for icon rendering.

## 5. Backward compatibility

- Items without `iconSrc` render exactly as before (text buttons)
- Existing consumers (none currently use iconSrc) are unaffected
- The `ds-contentswitcher--icons` modifier only activates when items have `iconSrc`
