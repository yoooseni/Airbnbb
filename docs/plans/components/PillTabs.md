---
kind: component
component: PillTabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=237-2219
facts_complete: true
open_questions: 0
---

# PillTabs plan

## 1. Request and applied rules

- Request: Implement Pill Tabs (237:2219) from Figma, update Storybook.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time: HtS9bMxdhQ0I4W43kETU48 · 237:2219 · 2026-12-10 (MCP)
- Token baseline: `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation |
|---|---|---|
| PillTabs role | Pill-shaped tab switcher, 3 states | Full tab component with items array API |
| Container | #EBEBEB background, 50px radius, 4px padding | Uses `--color-surface-raised`, `--radius-full` |
| Active tab | White background + shadow | Uses `--color-bg`, `--shadow-elevation-03` |
| Focus state | 2px #222222 border on active tab | Uses `--color-text` border |

## 3. Existing components and change scope

- **PillTabs** is new — full tab component with pill styling
- Files created:
  - `src/components/PillTabs/PillTabs.tsx`
  - `src/components/PillTabs/PillTabs.css`
  - `src/components/PillTabs/PillTabs.stories.tsx`
  - `src/components/PillTabs/index.ts`

## 4. Nested parts

Confirmed absence of nested instances. PillTabs renders native buttons only.

## 5. Figma states and sizes — full list

### PillTabs (237:2219)

| Node | State | Size | Key visual | Token mapping |
|---|---|---|---|---|
| 237:2217 | Default | 310×41 | #EBEBEB container, white active tab with shadow | container=`--color-surface-raised`, active=`--color-bg` |
| 237:2216 | Hover | 310×41 | Same as Default | No visual change |
| 237:2218 | Focus | 310×41 | Active tab gets #F7F7F7 bg + 2px #222222 border | active=`--color-surface`, border=`--color-text` |

## 6. Color · alpha · design token mapping

| Element / state | Figma value | Primitive | Semantic | Match |
|---|---|---|---|---|
| Container bg | #EBEBEB | `--color-neutral-02` | `--color-surface-raised` | ✓ |
| Active tab bg | #FFFFFF | `--color-shade-01` | `--color-bg` | ✓ |
| Active tab shadow | 0px 6px 8.5px rgba(0,0,0,0.08) | synthesized | `--shadow-elevation-03` | ✓ |
| Focus active bg | #F7F7F7 | `--color-neutral-01` | `--color-surface` | ✓ |
| Focus border | #222222 | `--color-shade-02` | `--color-text` | ✓ |
| Tab text | #222222 | `--color-shade-02` | `--color-text` | ✓ |

## 7. Source icons and assets

No icons. PillTabs uses text-only tabs.

## 8. Public API and actual behavior

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `PillTabItem[]` | `[]` | Array of tab options |
| `defaultTab` | `string` | `""` | Initially selected tab id |
| `onTabChange` | `(id: string) => void` | — | Fires on tab selection |
| `label` | `string` | `"Tabs"` | aria-label for tablist |
| `className` | `string` | — | Additional CSS classes |

## 9. Q&A and user decisions

No questions — all decisions confirmed from Figma facts.

## 10. Verification plan

| Check | Expected result | Method |
|---|---|---|
| PillTabs default | #EBEBEB container, white active tab with shadow | Storybook render |
| PillTabs focus | Active tab gets #F7F7F7 bg + 2px #222222 border | Storybook focus story |
| Keyboard navigation | Arrow keys move between tabs | Storybook play |
| Type check | No TS errors | `pnpm typecheck` |

## 11. User review

- Approved revision: —
- Conditions before implementation: plan approval
