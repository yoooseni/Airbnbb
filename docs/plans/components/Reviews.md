---
kind: component
component: Reviews
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-2300
facts_complete: true
open_questions: 0
---

# Reviews component plan

> AI-confirmed facts, interpretations, and decisions. No implementation files changed before approval.

## 1. Request and applied rules

- Request: Implement the Reviews component from Figma (node 234:2300) with both variants, and update Storybook.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time: HtS9bMxdhQ0I4W43kETU48 · 234:2300 · 2026-11-26 (cached by hook)
- Token baseline: `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Display-only review content: single review (avatar + author + date + comment) and rating scale list (category rows with progress bars + scores) | Pure presentational component, no interactivity | Confirmed |
| Clickable area | None in Figma | No clickable areas — static display | Confirmed |
| Click / select / open behavior | None shown | No callbacks or interactive behavior | Confirmed |
| Keyboard / focus scope | None in Figma | No focus management needed (display-only) | Confirmed |
| Disabled behavior | None in Figma | Not applicable | Confirmed |

## 3. Existing components and change scope

- Same-role existing component: none — this is a new component
- New component needed because no existing component covers review display or rating scales
- Files to create:
  - `src/components/Reviews/Reviews.tsx`
  - `src/components/Reviews/Reviews.css`
  - `src/components/Reviews/Reviews.stories.tsx`
  - `src/components/Reviews/index.ts`
- Files to modify:
  - `src/tokens/tokens.css` — add `--color-track` semantic token
- No existing consumers affected

## 4. Nested parts

No nested Figma instances found. The avatar in the Review variant is a simple circle (SVG ellipse filled #DDDDDD), not a component instance. It will be drawn inline as a gray circle placeholder; when `avatarSrc` is provided, an `<img>` renders instead.

Confirmed absence of nested instances.

## 5. Figma states and sizes — full list

| Figma node / combo | Read basis | Event or persistent state | Apply area | Values differing from base | Icon presence | Code API / CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| 223:1533 — Review type=Review · 567×102 | facts file read | Persistent display state | Single review card | Base variant | SVG: imgEllipse1 (40×40 gray circle) | `variant="review"` | ✓ |
| 225:1585 — Review type=Review Scale · 309×196 | facts file + variant tsx read | Persistent display state | Rating scale list (6 rows) | Flex column layout, no avatar | No SVG | `variant="review-scale"` | ✓ |

- Focus ring scope: N/A — display-only component, no interactive elements
- Figma states not in implementation: none — both variants covered
- No failed/truncated reads

## 6. Color · alpha · design token mapping

| Element / state | Figma value · alpha / variable | Primitive | Semantic / role | CSS computed value | Match | Notes |
|---|---|---|---|---|---|---|
| Review: author name text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Review: comment text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Review: date text | #717171 / Neutral 07 | `--color-neutral-07` | `--color-text-secondary` | `var(--color-text-secondary)` | ✓ | |
| Review: avatar circle fill | #DDDDDD / Neutral 03 | `--color-neutral-03` | `--color-border` | `var(--color-border)` | ✓ | Placeholder only |
| Scale: category label text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Scale: score value text | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | |
| Scale: progress track bg | #D3D3D3 / Neutral 04 | `--color-neutral-04` | `--color-track` (NEW) | `var(--color-track)` | ✓ | New semantic token, user-approved |
| Scale: progress fill bg | #222222 / Shade 02 | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ | Reuses text token for dark fill |

- New token: `--color-track: var(--color-neutral-04);` — added to semantic section of `tokens.css`
- Progress fill reuses `--color-text` (#222222) — exact match, role is dark foreground element

## 7. Source icons and assets

| Asset / Figma node | Source vector / hash | Size · color · stroke · rotation | States where shown | States where absent | Confirmed |
|---|---|---|---|---|---|
| imgEllipse1 | Downloaded SVG: `<svg ...><circle cx="20" cy="20" r="20" fill="#DDDDDD"/></svg>` | 40×40, fill #DDDDDD, no stroke | Review (223:1533) | Review Scale (225:1585) | ✓ |

- The avatar SVG is a simple gray circle used as a placeholder. In code, rendered as a `<div>` with background color when no `avatarSrc` is provided, or as `<img>` when `avatarSrc` is given.

## 8. Public API and actual behavior

| Prop / event | Basis | Default · allowed | Actual behavior / result | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `variant` | Figma reviewType property | `"review"` · `"review"` \| `"review-scale"` | Switches between single review and rating scale layout | N/A | ✓ |
| `authorName` | Figma text "Hanna" | `""` | Author name displayed in review header | N/A | ✓ |
| `date` | Figma text "January 2023" | `""` | Date displayed below author name | N/A | ✓ |
| `comment` | Figma text body | `""` | Review comment text | N/A | ✓ |
| `avatarSrc` | Figma imgEllipse1 (placeholder) | `undefined` | When provided, renders `<img>` in avatar position; otherwise gray circle | N/A | ✓ |
| `avatarAlt` | Accessibility | `""` | Alt text for avatar image | N/A | ✓ |
| `ratings` | Figma scale rows (6 categories) | `[]` | Array of `{ label: string; score: number; maxScore?: number }` for review-scale variant | N/A | ✓ |

- `maxScore` defaults to 5. Progress fill width = `(score / maxScore) * 100%` of 104px track.
- Standard HTML div attributes spread via `...rest`.

## 9. Q&A and user decisions

| ID | Open item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name — Figma name "Reviews" doesn't match existing component | "Reviews" (keep Figma name) / "Review" (singular) | Reviews (chosen in chat) | resolved |
| Q-02 | Progress track #D3D3D3 has no matching semantic token | Add `--color-track` → `--color-neutral-04` (new) / Reuse `--color-border` (inexact #DDDDDD) | Add --color-track (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Base state and canvas background | Review: 567×102, avatar + name + date + comment; Scale: 309×196, 6 category rows | Storybook render, computed style | Pending |
| All variants | Both `review` and `review-scale` render at source dimensions | Storybook Matrix story | Pending |
| Progress bar fill width | Fill = score/maxScore × track width (104px) | DOM measurement | Pending |
| Color tokens match source | All colors match Figma exact values | Computed style comparison | Pending |
| Avatar placeholder vs image | Gray circle without src; `<img>` with src | Storybook stories | Pending |
| Common rules and guards | No lint/type errors | `pnpm ai:check Reviews`, `pnpm ai:verify Reviews`, `pnpm typecheck`, `pnpm ds:guard` | Pending |

## 11. User review

- User decisions: Name = Reviews; Track token = `--color-track` → `--color-neutral-04`
- Approved revision: —
- Conditions before implementation: plan approval
