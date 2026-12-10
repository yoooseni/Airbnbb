---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=238-2153&m=dev
facts_complete: true
open_questions: 0
scope_nodes: [238:2154, 238:2156, 238:2158, 238:2160, 238:2162, 238:2164, 238:2166, 238:2168, 238:2174, 238:2180, 238:2183, 238:2186]
---

# Button — Primary variant implementation plan

> Only `variant="primary"` is in scope. Other variants (secondary, outline, tertiary) keep their existing styles unchanged.

## 1. Request and rules

- Task: Implement the Primary Button from Figma (node 238:2153) with all states (Default, Hover, Pressed, Focus, Disabled, Loading) and both sizes (Full Width → m/l, Small → s). Update Storybook stories.
- Figma file · node · cache time: `HtS9bMxdhQ0I4W43kETU48` · 238:2153 · fresh read today
- Target code/tokens: `src/components/Button/Button.tsx`, `Button.css`, `Button.stories.tsx`; tokens from `src/tokens/tokens.css`

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Standard action button, primary variant | Gradient-filled CTA button with interactive states | Confirmed via Q&A |
| Clickable area | Root `<button>` element, full bounding box | Native `<button>` with flex layout | Confirmed |
| Click/action | Standard button click | Native onClick, form submission, keyboard activation | Confirmed |
| Keyboard/focus | Tab-focusable; Focus state shows ring | `:focus-visible` with box-shadow ring (4px dark + 2px light) | Confirmed |
| Disabled | Native disabled attribute | Solid #DDDDDD bg, white text, no pointer events | Confirmed (follow Figma) |
| Loading | Loading state shows animated dots | `loading` prop → aria-busy, dots SVG, solid #DDDDDD bg | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/Button/Button.tsx` (starter), `Button.css`, `Button.stories.tsx`, `Button.figma.tsx`, `index.ts`
- Existing props: `variant`, `size` (l/m/s), `hasIcon`, `children`, plus native button attrs
- Changes needed:
  - **Button.tsx**: Add `loading` prop; render loading dots SVG when loading
  - **Button.css**: Replace `.ds-button--primary` styles with gradient tokens, add size-specific gradients, focus ring, disabled/loading states, loading animation
  - **Button.stories.tsx**: Add Primary stories for each state (Disabled, Loading) + Matrix; update Figma URL
  - **Button.figma.tsx**: Update Figma URL and Code Connect mapping
- Other variants (secondary, outline, tertiary): unchanged

## 4. Nested parts

No nested Figma instances. The button contains only text and (in loading state) an inline SVG. Confirmed absence of nested instances.

## 5. Figma states and sizes — full implementation matrix

| Figma node / combo | Dimensions | Event or persistent state | Visual delta from Default | Gradient token | Code CSS connection |
|---|---|---|---|---|---|
| 238:2164: Default, Full Width | 520×47 | Base state | — | `--gradient-primary-buttons-5` | `.ds-button--primary.ds-button--m, .ds-button--primary.ds-button--l` default bg |
| 238:2166: Default, Small | 91×48 | Base state | Smaller text (13px), auto-width | `--gradient-primary-buttons-6` | `.ds-button--primary.ds-button--s` default bg |
| 238:2154: Hover, Full Width | 520×47 | `:hover` | Different gradient | `--gradient-primary-buttons-1` | `.ds-button--primary.ds-button--m/l:hover` |
| 238:2156: Hover, Small | 91×48 | `:hover` | Different gradient | `--gradient-primary-buttons-2` | `.ds-button--primary.ds-button--s:hover` |
| 238:2160: Pressed, Full Width | 488×47 | `:active` | Different gradient (no width shrink per Q&A) | `--gradient-primary-buttons-3` | `.ds-button--primary.ds-button--m/l:active` |
| 238:2162: Pressed, Small | 91×48 | `:active` | Different gradient | `--gradient-primary-buttons-4` | `.ds-button--primary.ds-button--s:active` |
| 238:2180: Focus, Full Width | 528×55 | `:focus-visible` | +4px dark ring +2px light border | `--gradient-primary-buttons-5` (same as default) | `box-shadow` + border |
| 238:2183: Focus, Small | 99×56 | `:focus-visible` | +4px dark ring +2px light border | `--gradient-primary-buttons-6` (same as default) | `box-shadow` + border |
| 238:2186: Disabled, Full Width | 520×47 | `disabled` attr | Solid #DDDDDD bg, white text | none | `:disabled` override |
| 238:2158: Disabled, Small | 91×48 | `disabled` attr | Solid #DDDDDD bg, white text | none | `:disabled` override |
| 238:2168: Loading, Full Width | 520×47 | `loading` prop | Solid #DDDDDD bg, animated dots | none | `.ds-button--loading` override |
| 238:2174: Loading, Small | 84×48 | `loading` prop | Solid #DDDDDD bg, animated dots | none | `.ds-button--loading` override |

- Focus ring: 4px `--color-text` (#222222) dark ring + 2px `--color-neutral-04` (#D3D3D3) light border, implemented via `box-shadow: 0 0 0 2px var(--color-neutral-04), 0 0 0 6px var(--color-text)`. Outer radius ≈ 14px (button 8px + 6px shadow) vs Figma's 12px — 2px difference accepted.
- Figma states not in code: none — all Figma states map to CSS pseudo-classes or props.
- Pressed width shrink (520→488px): NOT implemented per user decision.

## 6. Color / alpha / token mapping

| Element / state | Figma value | primitive | semantic / role | CSS value | Match |
|---|---|---|---|---|---|
| Text (all states) | #FFFFFF | shade-01 | `--color-on-primary` | `var(--color-on-primary)` | ✓ |
| Default bg (m/l) | gradient | — | `--gradient-primary-buttons-5` | `var(--gradient-primary-buttons-5)` | ✓ |
| Default bg (s) | gradient | — | `--gradient-primary-buttons-6` | `var(--gradient-primary-buttons-6)` | ✓ |
| Hover bg (m/l) | gradient | — | `--gradient-primary-buttons-1` | `var(--gradient-primary-buttons-1)` | ✓ |
| Hover bg (s) | gradient | — | `--gradient-primary-buttons-2` | `var(--gradient-primary-buttons-2)` | ✓ |
| Pressed bg (m/l) | gradient | — | `--gradient-primary-buttons-3` | `var(--gradient-primary-buttons-3)` | ✓ |
| Pressed bg (s) | gradient | — | `--gradient-primary-buttons-4` | `var(--gradient-primary-buttons-4)` | ✓ |
| Disabled bg | #DDDDDD | neutral-03 | `--color-border` / `--color-neutral-03` | `var(--color-neutral-03)` | ✓ |
| Loading bg | #DDDDDD | neutral-03 | `--color-neutral-03` | `var(--color-neutral-03)` | ✓ |
| Focus dark ring | #222222 | shade-02 | `--color-text` | `var(--color-text)` | ✓ |
| Focus light border | #D3D3D3 | neutral-04 | **no semantic token** | `var(--color-neutral-04)` | ⚠ primitive used — no semantic mapping exists |
| Border radius | 8px | — | `--radius-md` | `var(--radius-md)` | ✓ |

- The focus light border color (#D3D3D3 = `--color-neutral-04`) has no semantic token. Used as primitive with note to add a semantic token later.
- Disabled/Loading text stays white (`--color-on-primary`) per Figma and user decision.

## 7. Icons and assets

| Asset | Source | Size / color | Appears in | Confirmed |
|---|---|---|---|---|
| Loading dots SVG | Figma asset (imgEllipses) | 36×8, circles r=4, fills: #EBEBEB + white×2 | Loading state (both sizes) | ✓ |

The loading SVG is embedded as inline JSX with CSS animation (opacity pulse with staggered delays).

## 8. Public API and behavior

| prop / event | Reason | Default / allowed | Behavior | Keyboard/disabled |
|---|---|---|---|---|
| `variant` | Existing | `"primary"` (default) | Gradient bg, white text | N/A |
| `size` | Existing | `"m"` (default), `"l"`, `"s"` | m/l: 16px text, py-14px; s: 13px text, px-24px py-16px | N/A |
| `loading` | **NEW** | `false` | Shows dots, solid bg, aria-busy | Not clickable when loading |
| `disabled` | Native | `false` | Solid bg, white text, cursor: not-allowed | Native disabled |
| `onClick` | Native | — | Standard click | Enter/Space activate |
| `hasIcon` | Existing | `false` | No visual change in primary (Icon=Off in Figma) | N/A |
| `children` | Existing | — | Button label text | N/A |

## 9. Q&A and user decisions

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Size mapping: Figma "Full Width" / "Small" → existing l/m/s | A) Two sizes: Full Width→m, Small→s, l=m B) Full Width=width behavior C) Match Figma exactly | A — Two sizes only | resolved |
| Q-02 | Pressed state width shrink (520→488px) | A) No shrink (Recommended) B) Shrink | A — No shrink | resolved |
| Q-03 | Disabled/Loading text color (white on #DDDDDD) | A) Follow Figma (Recommended) B) Use darker text | A — Follow Figma | resolved |
| Q-04 | Focus ring border color #D3D3D3 has no semantic token | A) Use `--color-neutral-04` primitive directly B) Create new semantic token first | A — Use primitive directly (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default primary (m/l and s) | Correct gradient, white text, 8px radius | Storybook render + computed style | `pnpm ai:check Button` |
| Hover state | Gradient changes to --gradient-primary-buttons-1/2 | Playwright real pointer hover | `pnpm ai:verify Button` |
| Pressed state | Gradient changes to --gradient-primary-buttons-3/4, no width change | Playwright pointer down | `pnpm ai:verify Button` |
| Focus state | Box-shadow ring visible (dark + light) | Tab key in Storybook | `pnpm ai:verify Button` |
| Disabled state | Solid #DDDDDD bg, white text, no click | `disabled` attr + click test | `pnpm ai:verify Button` |
| Loading state | Solid #DDDDDD bg, animated dots, no text | `loading` prop + aria-busy | `pnpm ai:verify Button` |
| Click behavior | onClick fires, form submit works | Storybook play fn | play function |
| Type check | No errors | `pnpm typecheck` | exit 0 |
| Design system guard | No violations | `pnpm ds:guard` | exit 0 |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User decisions recorded in Q&A
- Approved revision: —
- Remaining before implementation: Q-04 (focus ring primitive usage)
