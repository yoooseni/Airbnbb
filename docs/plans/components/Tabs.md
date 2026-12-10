---
kind: component
components: [Tabs]
revision: 5
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=229-2214
facts_complete: true
open_questions: 0
---

# Tabs (underline variant) + PillTabs plan

> Revision 2: Add "underline" variant to existing Tabs; create new PillTabs component.

## 1. Request and applied rules

- Request: Implement Underline Tabs (229:2214) and Pill Tabs (237:2219) from Figma, update Storybook.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · nodes · read time: HtS9bMxdhQ0I4W43kETU48 · 229:2214 + 237:2219 · 2026-12-10 (hook + MCP)
- Token baseline: `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Underline Tabs role | Tab with icon + label + underline, 4 states × Line On/Off × Icon On/Off | Add "underline" variant to existing Tabs, supports optional icon per tab | Confirmed (chat) |
| Underline color | #222222 (active), #717171 (inactive), #B0B0B0 (hover/pressed inactive) | Uses `--color-text`, `--color-text-secondary`, `--color-text-disabled` | Confirmed |
| Pill Tabs role | Pill-shaped container with selectable options, 3 states | New full tab component with items array API | Confirmed (chat) |
| Pill container | #EBEBEB background, 50px radius, 4px padding | Uses `--color-surface-raised`, `--radius-full` | Confirmed |
| Pill active | White background + shadow | Uses `--color-bg`, `--shadow-elevation-03` | Confirmed |
| Pill focus | 2px #222222 border on active tab | Uses `--color-text` border | Confirmed |

## 3. Existing components and change scope

- **Tabs** exists at `src/components/Tabs/` — has "line" and "contained" variants, needs "underline" variant added
- **PillTabs** is new — full tab component with pill styling
- Files to modify:
  - `src/components/Tabs/Tabs.tsx` — add "underline" variant support, icon prop per tab
  - `src/components/Tabs/Tabs.css` — underline variant styles matching Figma
  - `src/components/Tabs/Tabs.stories.tsx` — add underline variant stories
- Files to create:
  - `src/components/PillTabs/PillTabs.tsx`
  - `src/components/PillTabs/PillTabs.css`
  - `src/components/PillTabs/PillTabs.stories.tsx`
  - `src/components/PillTabs/index.ts`

## 4. Nested parts

**Tabs (underline variant) only:**

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Dome (235:1804) | House icon | all Icon=On variants | Underline Tabs | `Icon { name: "home" }` with house SVG | confirmed |

- The "Dome" is a house/home icon. Will use the existing Icon component with the SVG from Figma.
- TabItem interface extended with optional `icon?: ReactNode` prop.

**PillTabs:** No nested instances. Confirmed absence of nested parts.

## 5. Figma states and sizes — full list

### Underline Tabs (added to existing Tabs)

| Figma node / combo | Read basis | Event or persistent state | Apply area | Values differing from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 150:2355 Default/Line=On/Icon=On · 40×65 | facts file | Base active tab | Icon + label + underline | #222222 text, #222222 underline | House SVG | `variant="underline"` + `aria-selected="true"` | ✓ |
| 229:2085 Default/Line=On/Icon=Off · 37×33 | facts file | Base active, no icon | Label + underline | #222222 text, #222222 underline | None | `variant="underline"` no icon | ✓ |
| 225:1692 Default/Line=Off/Icon=On · 40×49 | facts file | Inactive tab | Icon + label, no underline | #717171 text | House SVG (gray) | `variant="underline"` inactive | ✓ |
| 229:2086 Default/Line=Off/Icon=Off · 37×17 | facts file | Inactive, no icon | Label only | #717171 text | None | `variant="underline"` inactive no icon | ✓ |
| 225:1728 Hover/Line=On/Icon=On · 40×65 | facts file | `:hover` active | Icon + label + underline | #222222 text, #D3D3D3 underline | House SVG | `:hover` + selected | ✓ |
| 229:2087 Hover/Line=On/Icon=Off · 39×33 | facts file | `:hover` active no icon | Label + underline | #B0B0B0 text, #B0B0B0 underline | None | `:hover` + selected no icon | ✓ |
| 225:1727 Hover/Line=Off/Icon=On · 40×49 | facts file | `:hover` inactive | Icon + label | #717171 text | House SVG | `:hover` inactive | ✓ |
| 229:2084 Hover/Line=Off/Icon=Off · 37×17 | facts file | `:hover` inactive no icon | Label only | #B0B0B0 text | None | `:hover` inactive no icon | ✓ |
| 229:1867 Pressed/Line=Off/Icon=On · 40×49 | facts file | `:active` inactive | Icon + label | #717171 text | House SVG | `:active` inactive | ✓ |
| 229:2082 Pressed/Line=On/Icon=Off · 39×33 | facts file | `:active` active no icon | Label + underline | #B0B0B0 text, #B0B0B0 underline | None | `:active` + selected no icon | ✓ |
| 229:2081 Pressed/Line=Off/Icon=Off · 37×17 | facts file | `:active` inactive no icon | Label only | #B0B0B0 text | None | `:active` inactive no icon | ✓ |
| 229:1866 Pressed/Line=On/Icon=On · 40×65 | facts file | `:active` active | Icon + label + underline | #222222 text, #D3D3D3 underline | House SVG | `:active` + selected | ✓ |
| 225:1762 Focus/Line=On/Icon=On · 60×75 | facts file | `:focus-visible` active | Icon + label + underline + focus ring | #222222 text, #D3D3D3 underline, 2px #222222 focus ring | House SVG | `:focus-visible` + selected | ✓ |
| 229:2083 Focus/Line=On/Icon=Off · 72×51 | facts file | `:focus-visible` active no icon | Label + underline + focus ring | #222222 text, #D3D3D3 underline, 2px #222222 focus ring | None | `:focus-visible` + selected no icon | ✓ |
| 227:1790 Focus/Line=Off/Icon=On · 60×69 | facts file | `:focus-visible` inactive | Icon + label + focus ring | #717171 text, 2px #222222 focus ring | House SVG | `:focus-visible` inactive | ✓ |
| 229:2080 Focus/Line=Off/Icon=Off · 69×49 | facts file | `:focus-visible` inactive no icon | Label + focus ring | #717171 text, 2px #222222 focus ring | None | `:focus-visible` inactive no icon | ✓ |

### PillTabs (new)

| Figma node / combo | Read basis | Event or persistent state | Apply area | Values differing from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 237:2217 Default · 310×41 | MCP design context | Base | Pill container + tabs | #EBEBEB container, white active tab with shadow | None | `variant="pill"` base | ✓ |
| 237:2216 Hover · 310×41 | MCP metadata | `:hover` | Same as Default | No visual change in Figma | None | `:hover` | ✓ |
| 237:2218 Focus · 310×41 | MCP design context | `:focus-visible` | Active tab gets 2px border | #F7F7F7 active bg, 2px #222222 border | None | `:focus-visible` | ✓ |

- Focus ring scope: The focus ring wraps the active tab pill, not the entire container.
- Figma states not in implementation: none — all states covered.

## 6. Color · alpha · design token mapping

### Underline Tabs

| Element / state | Figma value · alpha / variable | Primitive | Semantic / role | CSS computed value | Match | Notes |
|---|---|---|---|---|---|---|
| Active tab text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Active underline | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | Different from existing "line" variant which uses primary |
| Inactive tab text | #717171 / Neutral 07 | `--color-neutral-07` | `--color-text-secondary` | `var(--color-text-secondary)` | ✓ | |
| Hover/Pressed inactive text | #B0B0B0 / Neutral 06 | `--color-neutral-06` | `--color-text-disabled` | `var(--color-text-disabled)` | ✓ | Reuses disabled token for muted state |
| Hover/Pressed active underline | #D3D3D3 / Neutral 04 | `--color-neutral-04` | `--color-track` | `var(--color-track)` | ✓ | Already exists from Reviews |
| Focus ring | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | 2px border |
| Icon (active) | #222222 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Icon (inactive) | #717171 | `--color-neutral-07` | `--color-text-secondary` | `var(--color-text-secondary)` | ✓ | |

### PillTabs

| Element / state | Figma value · alpha / variable | Primitive | Semantic / role | CSS computed value | Match | Notes |
|---|---|---|---|---|---|---|
| Container background | #EBEBEB / Neutral 02 | `--color-neutral-02` | `--color-surface-raised` | `var(--color-surface-raised)` | ✓ | |
| Active tab background | #FFFFFF / Shade 01 | `--color-shade-01` | `--color-bg` | `var(--color-bg)` | ✓ | |
| Active tab shadow | 0px 6px 8.5px rgba(0,0,0,0.08) | synthesized | `--shadow-elevation-03` | `var(--shadow-elevation-03)` | ✓ | Close match |
| Focus active tab bg | #F7F7F7 / Neutral 01 | `--color-neutral-01` | `--color-surface` | `var(--color-surface)` | ✓ | Slightly different from default active |
| Focus active tab border | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | 2px border |
| Tab text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | 14px Semibold |

## 7. Source icons and assets

| Asset / Figma node | Source vector / hash | Size · color · stroke · rotation | States where shown | States where absent | Confirmed |
|---|---|---|---|---|---|
| House icon (Dome) | SVG: house path fill=#222222 | 24×24 | Icon=On variants (active: #222222, inactive: #717171) | Icon=Off variants | ✓ |

- Implementation: Use Icon component with house SVG. Color controlled by CSS `color` property (inherits from parent).

## 8. Public API and actual behavior

### Tabs (underline variant added)

| Prop / event | Basis | Default · allowed | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `variant` | Existing + new | `"line"` · `"line"` \| `"contained"` \| `"underline"` | "underline" uses #222222 underline, supports icon | Native tab keyboard | ✓ |
| `items` | Existing | `TabItem[]` | Extended with optional `icon?: ReactNode` | — | ✓ |
| All existing props | Existing | — | Unchanged | Native | ✓ |

### PillTabs (new)

| Prop / event | Basis | Default · allowed | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `items` | Figma tabs | `TabItem[]` | Array of tab options | Native tab keyboard | ✓ |
| `defaultTab` | Figma | `""` | Initially selected tab id | — | ✓ |
| `onTabChange` | Figma | — | Fires on tab selection | — | ✓ |
| `label` | Accessibility | `"Tabs"` | aria-label for tablist | — | ✓ |
| `className` | Standard | — | Additional CSS classes | — | ✓ |

## 9. Q&A and user decisions

| ID | Open item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Underline Tabs: new variant or separate component | Add as Tabs variant (Recommended) / New component | Add as Tabs variant (chosen in chat) | resolved |
| Q-02 | Dome icon handling | Use Icon component (Recommended) / Inline SVG | Use Icon component (chosen in chat) | resolved |
| Q-03 | Pill Tabs API | Full tab component (Recommended) / Fixed toggle | Full tab component (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Tabs underline variant | Icon + label + #222222 underline, correct colors per state | Storybook render, computed style | Pending |
| Tabs underline hover/pressed | Underline changes to #D3D3D3, text to #B0B0B0 when inactive | Storybook hover/pressed stories | Pending |
| Tabs underline focus | 2px #222222 focus ring around tab | Storybook focus story | Pending |
| PillTabs default | #EBEBEB container, white active tab with shadow | Storybook render | Pending |
| PillTabs focus | Active tab gets #F7F7F7 bg + 2px #222222 border | Storybook focus story | Pending |
| Keyboard navigation | Arrow keys move between tabs, Tab enters tablist | Storybook play | Pending |
| Common rules and guards | No lint/type errors | `pnpm ai:check`, `pnpm typecheck`, `pnpm ds:guard` | Pending |

## 11. User review

- User decisions: Add underline as Tabs variant; Use Icon component for Dome; PillTabs as full tab component
- Approved revision: —
- Conditions before implementation: plan approval
