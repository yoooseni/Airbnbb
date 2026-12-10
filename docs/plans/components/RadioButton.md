---
kind: component
components: [RadioButton, RadioButtonsWithLabels]
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=213-1944
facts_complete: true
open_questions: 0
---

# RadioButton + RadioButtonsWithLabels plan

> Revision 2: Update existing RadioButton to match Figma custom design; add new RadioButtonsWithLabels composite.

## 1. Request and applied rules

- Request: Implement Radio Button (213:1944) and Radio Buttons with Labels (213:1943) from Figma, update Storybook.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · nodes · read time: HtS9bMxdhQ0I4W43kETU48 · 213:1944 + 213:1943 · 2026-12-10 (hook + MCP)
- Token baseline: `src/tokens/tokens.css` (current, includes `--color-track`)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| RadioButton role | Custom-styled radio input, 24×24 circle, 6 state variants | Replace native accent-color with custom CSS/SVG matching Figma | Confirmed |
| RadioButton interactivity | Native `<input type="radio">` | Keep interactive input, custom visual | Confirmed |
| RadioButtonsWithLabels role | Composite: Radio Button + label + optional subtext | New component wrapping RadioButton with text layout | Confirmed |
| Subtext=on radio shape | Figma shows square, but user confirmed circle | Use real circular Radio Button for all variants | Confirmed (chat) |
| Border color for Subtext=on | #C2C2C2 in Figma | Reuse `--color-border-strong` | Confirmed (chat) |

## 3. Existing components and change scope

- **RadioButton** exists at `src/components/RadioButton/` — uses native `accent-color` styling, needs CSS update to match Figma custom design
- **RadioButtonsWithLabels** is new — composite component
- Files to modify:
  - `src/components/RadioButton/RadioButton.tsx` — update to use custom visual (hidden input + styled indicator)
  - `src/components/RadioButton/RadioButton.css` — custom radio circle styles matching Figma
  - `src/components/RadioButton/RadioButton.stories.tsx` — add Figma state stories
- Files to create:
  - `src/components/RadioButtonsWithLabels/RadioButtonsWithLabels.tsx`
  - `src/components/RadioButtonsWithLabels/RadioButtonsWithLabels.css`
  - `src/components/RadioButtonsWithLabels/RadioButtonsWithLabels.stories.tsx`
  - `src/components/RadioButtonsWithLabels/index.ts`

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Radio Button (in 213:1943) | Radio Button | All states | RadioButtonsWithLabels | `RadioButton { checked, onChange }` | confirmed |

- RadioButtonsWithLabels renders RadioButton as its radio indicator, plus label and optional subtext.

## 5. Figma states and sizes — full list

### RadioButton (213:1944)

| Figma node / combo | Read basis | Event or persistent state | Apply area | Values differing from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 157:2614 Default/Unchecked · 24×24 | facts file | Base state | Radio circle | White fill, #DDDDDD border | SVG: circle r=11.5 stroke #DDDDDD | `:default` CSS | ✓ |
| 157:2718 Default/Checked · 24×24 | variant tsx | Persistent checked | Radio circle | #222222 fill + stroke, white inner dot r=4 | SVG: filled circle + white dot | `:checked` CSS | ✓ |
| 157:2619 Hover/Unchecked · 24×24 | variant tsx | `:hover` | Radio circle | Border changes to #222222 | SVG: circle stroke #222222 | `:hover` CSS | ✓ |
| 213:1527 Hover/Checked · 24×24 | variant tsx | `:hover` + checked | Radio circle | Same as Default/Checked | SVG: same as checked | `:hover:checked` CSS | ✓ |
| 157:2633 Focus/Unchecked · 32×32 | variant tsx | `:focus-visible` | Outer ring + inner radio | Outer ring r=15 stroke 2px #222222, inner 24×24 at center | SVG: two circles | `:focus-visible` CSS | ✓ |
| 157:2711 Focus/Checked · 32×32 | variant tsx | `:focus-visible` + checked | Outer ring + inner checked radio | Same outer ring, inner is checked state | SVG: outer ring + checked inner | `:focus-visible:checked` CSS | ✓ |

### RadioButtonsWithLabels (213:1943)

| Figma node / combo | Read basis | Event or persistent state | Apply area | Values differing from base | Icon presence | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 213:1934 Default/Unchecked/Subtext=off · 93×24 | MCP metadata | Base | Radio + label row | Flex row, gap 12px, items center | RadioButton | `subtext=false` | ✓ |
| 213:1939 Default/Unchecked/Subtext=on · 360×42 | MCP design context | Base | Radio + label + subtext | Flex row, gap 16px, items start, label col with 4px gap | RadioButton | `subtext=true` | ✓ |
| 213:1936 Focus/Unchecked/Subtext=on · 368×42 | MCP metadata | `:focus-visible` | Same layout, focus ring on radio | Focus expands radio to 32×32 | RadioButton focus | `:focus-visible` | ✓ |

- Focus ring scope: The focus ring wraps only the radio button (expands to 32×32), not the entire row.
- Figma states not in implementation: none — all 6 RadioButton states + 3 RadioButtonsWithLabels layouts covered.

## 6. Color · alpha · design token mapping

| Element / state | Figma value · alpha / variable | Primitive | Semantic / role | CSS computed value | Match | Notes |
|---|---|---|---|---|---|---|
| Radio circle fill (unchecked) | #FFFFFF / Shade 01 | `--color-shade-01` | `--color-bg` | `var(--color-bg)` | ✓ | |
| Radio circle border (unchecked) | #DDDDDD / Neutral 03 | `--color-neutral-03` | `--color-border` | `var(--color-border)` | ✓ | |
| Radio circle fill+border (checked) | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | Reuses text token |
| Radio inner dot (checked) | #FFFFFF / Shade 01 | `--color-shade-01` | `--color-bg` | `var(--color-bg)` | ✓ | |
| Radio border (hover unchecked) | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | Border darkens on hover |
| Focus ring stroke | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | 2px stroke, r=15 |
| Label text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | 16px Regular |
| Subtext | #5E5E5E / Neutral 08 | `--color-neutral-08` | `--color-text-tertiary` | `var(--color-text-tertiary)` | ✓ | 14px Regular |
| Subtext=on box border (Figma) | #C2C2C2 / Neutral 05 | `--color-neutral-05` | `--color-border-strong` | `var(--color-border-strong)` | ✓ | Not used (circle instead) |

## 7. Source icons and assets

| Asset / Figma node | Source vector / hash | Size · color · stroke · rotation | States where shown | States where absent | Confirmed |
|---|---|---|---|---|---|
| Unchecked radio | SVG: circle cx=12 cy=12 r=11.5 fill=white stroke=#DDDDDD | 24×24 | Default/Hover Unchecked | Checked, Focus | ✓ |
| Checked radio | SVG: circle r=11.5 fill=#222 stroke=#222 + circle r=4 fill=white | 24×24 | Default/Hover Checked | Unchecked | ✓ |
| Hover unchecked | SVG: circle r=11.5 fill=white stroke=#222 | 24×24 | Hover Unchecked | Others | ✓ |
| Focus unchecked | SVG: outer circle r=15 stroke 2px #222 + inner circle r=11.5 fill=white stroke=#222 | 32×32 | Focus Unchecked | Others | ✓ |
| Focus checked | SVG: outer circle r=15 stroke 2px #222 + inner checked (filled #222 + white dot) | 32×32 | Focus Checked | Others | ✓ |

- Implementation: CSS-only using `::before`/`::after` pseudo-elements on a styled `<span>`, no SVG files needed. The native `<input type="radio">` is visually hidden.

## 8. Public API and actual behavior

### RadioButton (updated)

| Prop / event | Basis | Default · allowed | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `checked` | Native input | `false` | Controls checked visual state | Native radio keyboard | ✓ |
| `onChange` | Native input | — | Fires on selection change | Native | ✓ |
| `name` | Native input | — | Groups radios together | Native | ✓ |
| `disabled` | Native input | `false` | Visual + functional disabled | Native disabled | ✓ |
| `label` | Existing API | `""` | Text next to radio | — | ✓ |
| `value` | Native input | — | Value for group selection | Native | ✓ |

### RadioButtonsWithLabels (new)

| Prop / event | Basis | Default · allowed | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `checked` | RadioButton | `false` | Controls radio checked state | Native | ✓ |
| `onChange` | RadioButton | — | Fires on selection change | Native | ✓ |
| `name` | RadioButton | — | Groups radios | Native | ✓ |
| `label` | Figma text "Keypad" | `""` | Primary label text (16px) | — | ✓ |
| `subtext` | Figma subtext | `""` | Secondary description text (14px, tertiary color) | — | ✓ |
| `disabled` | RadioButton | `false` | Visual + functional disabled | Native | ✓ |
| `value` | RadioButton | — | Value for group selection | Native | ✓ |

## 9. Q&A and user decisions

| ID | Open item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Subtext=on shows square in Figma, not circle | Use real Radio Button (circle) / Keep square | Use real Radio Button (chosen in chat) | resolved |
| Q-02 | Component API: interactive or display-only | Interactive `<input>` (Recommended) / Display-only | Interactive `<input>` (chosen in chat) | resolved |
| Q-03 | Border token for Subtext=on box | Reuse --color-border-strong (Recommended) / Add new token | Reuse --color-border-strong (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| RadioButton base state | 24×24 white circle with #DDDDDD border | Storybook render, computed style | Pending |
| RadioButton checked | 24×24 #222222 circle with white dot | Storybook render | Pending |
| RadioButton hover | Border changes to #222222 | Storybook hover story | Pending |
| RadioButton focus | 32×32 with outer ring | Storybook focus story | Pending |
| RadioButtonsWithLabels layout | Radio + label row, optional subtext below label | Storybook render | Pending |
| RadioButtonsWithLabels subtext | 14px tertiary text below 16px label | Computed style | Pending |
| Interactive behavior | Click changes checked state, keyboard navigation works | Storybook play | Pending |
| Common rules and guards | No lint/type errors | `pnpm ai:check`, `pnpm typecheck`, `pnpm ds:guard` | Pending |

## 11. User review

- User decisions: Use real Radio Button (circle) for all variants; Interactive `<input>`; Reuse `--color-border-strong`
- Approved revision: —
- Conditions before implementation: plan approval
