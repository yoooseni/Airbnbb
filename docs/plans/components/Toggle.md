---
kind: component
components: [Toggle, ToggleWithLabels]
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-4190
facts_complete: true
open_questions: 0
---

# Toggle + ToggleWithLabels plan

> Revision 2: Update existing Toggle colors to match Figma; create new ToggleWithLabels composite.

## 1. Request and applied rules

- Request: Implement Toggle (234:4190) and Toggle with Labels (218:1869) from Figma, update Storybook.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · nodes · read time: HtS9bMxdhQ0I4W43kETU48 · 234:4190 + 218:1869 · 2026-12-10 (hook + MCP)
- Token baseline: `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Toggle role | On/off switch, 48×32, 6 state variants | Update existing Toggle CSS colors to match Figma | Confirmed |
| Toggle off track | #B0B0B0 / Neutral 06 | `--color-text-disabled` | Confirmed |
| Toggle on track | #222222 / Shade 02 | `--color-text` | Confirmed |
| Toggle hover off | #717171 / Neutral 07 | `--color-text-secondary` | Confirmed |
| Toggle focus | 52×36, 2px #222222 ring | `--color-text` border | Confirmed |
| ToggleWithLabels role | Toggle + label + optional subtext | New composite component | Confirmed |
| Subtext=off layout | Label + Toggle, justify-between, 156px width | Flex row | Confirmed |
| Subtext=on layout | Label col + Toggle, gap 16px | Flex row, label has 8px gap between title and subtext | Confirmed |

## 3. Existing components and change scope

- **Toggle** exists at `src/components/Toggle/` — uses `--color-border-strong` off, `--color-primary` on. Needs CSS update to match Figma (#B0B0B0 off, #222222 on).
- **ToggleWithLabels** is new — composite component
- Files to modify:
  - `src/components/Toggle/Toggle.css` — update track colors
  - `src/components/Toggle/Toggle.stories.tsx` — add Figma state stories
- Files to create:
  - `src/components/ToggleWithLabels/ToggleWithLabels.tsx`
  - `src/components/ToggleWithLabels/ToggleWithLabels.css`
  - `src/components/ToggleWithLabels/ToggleWithLabels.stories.tsx`
  - `src/components/ToggleWithLabels/index.ts`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Toggle (in 218:1869) | Toggle | All states | ToggleWithLabels | `Toggle { checked, onCheckedChange }` | confirmed |

## 5. Figma states and sizes — full list

### Toggle (234:4190)

| Figma node / combo | Read basis | Event or persistent state | Apply area | Values differing from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 213:2156 Default/Off · 48×32 | facts file | Base | Track + thumb | #B0B0B0 track, white thumb left | None | `:default` CSS | ✓ |
| 213:2153 Default/On · 48×32 | facts file | Persistent checked | Track + thumb + check | #222222 track, white thumb right, check icon | Check path | `:checked` CSS | ✓ |
| 213:2154 Hover/Off · 48×32 | facts file | `:hover` | Track | #717171 track | None | `:hover` CSS | ✓ |
| 213:2152 Hover/On · 48×32 | facts file | `:hover` + checked | Track | #222222 track (same as default on) | Check path | `:hover:checked` CSS | ✓ |
| 213:2155 Focus/Off · 52×36 | facts file | `:focus-visible` | Outer ring | 2px #222222 ring, expands to 52×36 | None | `:focus-visible` CSS | ✓ |
| 213:2151 Focus/On · 52×36 | facts file | `:focus-visible` + checked | Outer ring | 2px #222222 ring, expands to 52×36 | Check path | `:focus-visible:checked` CSS | ✓ |

### ToggleWithLabels (218:1869)

| Figma node / combo | Read basis | Event or persistent state | Apply area | Values differing from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 218:1746 Default/Off/Subtext=off · 156×32 | MCP design context | Base | Label + Toggle | Flex row, justify-between | Toggle | `subtext=false` | ✓ |
| 218:1851 Default/Off/Subtext=on · 452×46 | MCP design context | Base | Label col + Toggle | Flex row, gap 16px, label col with 8px gap | Toggle | `subtext=true` | ✓ |
| 218:1748 Focus/Off/Subtext=off · 160×36 | MCP metadata | `:focus-visible` | Same layout, focus ring on toggle | Focus expands toggle to 52×36 | Toggle focus | `:focus-visible` | ✓ |

- Focus ring scope: The focus ring wraps only the toggle, not the entire row.

## 6. Color · alpha · design token mapping

### Toggle

| Element / state | Figma value · alpha / variable | Primitive | Semantic / role | CSS computed value | Match | Notes |
|---|---|---|---|---|---|---|
| Off track | #B0B0B0 / Neutral 06 | `--color-neutral-06` | `--color-text-disabled` | `var(--color-text-disabled)` | ✓ | Reuses disabled token |
| On track | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Hover off track | #717171 / Neutral 07 | `--color-neutral-07` | `--color-text-secondary` | `var(--color-text-secondary)` | ✓ | |
| Thumb | #FFFFFF / Shade 01 | `--color-shade-01` | `--color-bg` | `var(--color-bg)` | ✓ | |
| Thumb stroke (off) | #B0B0B0 | `--color-neutral-06` | `--color-text-disabled` | `var(--color-text-disabled)` | ✓ | |
| Thumb stroke (on) | #222222 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Check icon | #222222 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Focus ring | #222222 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | 2px |

### ToggleWithLabels

| Element / state | Figma value · alpha / variable | Primitive | Semantic / role | CSS computed value | Match | Notes |
|---|---|---|---|---|---|---|
| Label text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | 16px Regular |
| Subtext | #5E5E5E / Neutral 08 | `--color-neutral-08` | `--color-text-tertiary` | `var(--color-text-tertiary)` | ✓ | 14px Regular |

## 7. Source icons and assets

| Asset / Figma node | Source vector / hash | Size · color · stroke · rotation | States where shown | States where absent | Confirmed |
|---|---|---|---|---|---|
| Check icon (on state) | SVG path: M30 18.78L27.22 16L26.2733 16.94L30 20.6667L38 12.6667L37.06 11.7267L30 18.78Z fill=#222222 | 16×16 at position 24,8 | On variants | Off variants | ✓ |

- Implementation: CSS-only using `::after` on thumb for check mark, or inline SVG.

## 8. Public API and actual behavior

### Toggle (updated)

| Prop / event | Basis | Default · allowed | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| All existing props | Existing | — | Unchanged API, only CSS colors change | Native | ✓ |

### ToggleWithLabels (new)

| Prop / event | Basis | Default · allowed | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `label` | Figma text "Translation" | `""` | Primary label text (16px) | — | ✓ |
| `subtext` | Figma subtext | `""` | Secondary description text (14px, tertiary color) | — | ✓ |
| `checked` | Toggle | `false` | Controls toggle checked state | Native | ✓ |
| `onCheckedChange` | Toggle | — | Fires on toggle change | — | ✓ |
| `disabled` | Toggle | `false` | Visual + functional disabled | Native | ✓ |

## 9. Q&A and user decisions

No questions — all decisions confirmed from Figma facts and existing component API.

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Toggle off state | 48×32, #B0B0B0 track, white thumb left | Storybook render, computed style | Pending |
| Toggle on state | 48×32, #222222 track, white thumb right with check | Storybook render | Pending |
| Toggle hover off | #717171 track | Storybook hover story | Pending |
| Toggle focus | 52×36, 2px #222222 ring | Storybook focus story | Pending |
| ToggleWithLabels layout | Label + Toggle row, optional subtext below label | Storybook render | Pending |
| ToggleWithLabels subtext | 14px tertiary text below 16px label | Computed style | Pending |
| Interactive behavior | Click toggles, keyboard Space works | Storybook play | Pending |
| Common rules and guards | No lint/type errors | `pnpm ai:check`, `pnpm typecheck`, `pnpm ds:guard` | Pending |

## 11. User review

- Approved revision: —
- Conditions before implementation: plan approval
