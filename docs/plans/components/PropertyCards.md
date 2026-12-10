---
kind: component
components: [PropertyTypeCard, SleepCard, SleepAreaIcon, PropertyTypeIcon]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-2853
facts_complete: true
open_questions: 0
---

# PropertyTypeCard + SleepCard + SleepAreaIcon + PropertyTypeIcon plan

## 1. Request and applied rules

- Request: Implement 4 Figma components (234:2853, 234:3666, 234:3680, 234:3911), update Storybook.
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · nodes · read time: HtS9bMxdhQ0I4W43kETU48 · 234:2853 + 234:3666 + 234:3680 + 234:3911 · 2026-12-10 (hook + MCP)
- Token baseline: `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Component | Role | Interactive | User decision |
|---|---|---|---|
| PropertyTypeCard | Clickable card: icon + label, 5 states | Yes — button with onClick | Confirmed (chat) |
| SleepCard | Display card: bed icon + title + subtitle | No — static display | Confirmed |
| SleepAreaIcon | Bed type icon (5 variants) | No — icon only | Confirmed |
| PropertyTypeIcon | Property type icon (4 variants) | No — icon only | Confirmed |

## 3. Existing components and change scope

- No existing components match. All 4 are new.
- Files to create:
  - `src/components/PropertyTypeCard/` (tsx, css, stories, index)
  - `src/components/SleepCard/` (tsx, css, stories, index)
  - `src/components/SleepAreaIcon/` (tsx, css, stories, index)
  - `src/components/PropertyTypeIcon/` (tsx, css, stories, index)

## 4. Nested parts

- PropertyTypeCard: Confirmed absence of nested kit instances — icon drawn inline from Figma SVG.
- SleepCard: Confirmed absence of nested kit instances — icon drawn inline from Figma SVG.
- SleepAreaIcon: Confirmed absence of nested instances — drawn from Figma SVGs.
- PropertyTypeIcon: Confirmed absence of nested instances — drawn from Figma SVGs.

## 5. Figma states and sizes — full list

### PropertyTypeCard (234:2853) — 166×123

| Node | State | Size | Key visual | Token mapping |
|---|---|---|---|---|
| 234:2852 | Default | 166×123 | White bg, #DDDDDD border, icon + "House" | bg=`--color-bg`, border=`--color-border` |
| 234:2850 | Hover | 166×123 | Border changes to #222222 | border=`--color-text` |
| 234:2848 | Pressed | 161×119 | Border #222222, slightly smaller | border=`--color-text` |
| 234:2851 | Focus | 172×129 | Outer ring 2px #222222, inner card unchanged | ring=`--color-text` |
| 234:2849 | Selected | 166×123 | #F7F7F7 bg, #222222 border | bg=`--color-surface`, border=`--color-text` |

### SleepCard (234:3666) — 207×143

| Element | Figma value | Token |
|---|---|---|
| Card bg | #FFFFFF | `--color-bg` |
| Card border | #DDDDDD | `--color-border` |
| Title "Bedroom 1" | 16px Semibold, #222222 | `--color-text`, `--font-type-body-copy-16pt-semibold` |
| Subtitle "1 queen bed" | 14px Regular, #222222 | `--color-text`, `--font-type-body-copy-14pt-regular` |
| Icon position | 24px from top-left | `calc(var(--spacing) * 6)` |

### SleepAreaIcon (234:3680) — 24×24 each

5 variants: Single Bed, Crib, Living Room, Bunk Bed, Queen Bed. Each is a unique SVG.

### PropertyTypeIcon (234:3911) — 32×32 each

4 variants: house, Apartment, Guesthouse, Hotel. Each is a unique SVG.

## 6. Color · alpha · design token mapping

All colors map to existing tokens:
- #FFFFFF → `--color-bg`
- #F7F7F7 → `--color-surface`
- #DDDDDD → `--color-border`
- #222222 → `--color-text`

No new tokens needed.

## 7. Source icons and assets

### SleepAreaIcon SVGs (24×24)
- Single Bed: `imgGroup11` — bed frame
- Crib: `imgGroup12` — crib with bars
- Living Room: `imgGroup13` — sofa
- Bunk Bed: `imgGroup14` — bunk bed
- Queen Bed: `imgGroup15` — queen bed

### PropertyTypeIcon SVGs (32×32)
- house: `imgGroup` — house with door
- Apartment: `imgTypeApartment` — apartment building
- Guesthouse: `imgGroup17` — guesthouse
- Hotel: `imgGroup18` — hotel building

All icons will be stored as inline SVG in the component CSS or as SVG files in `src/assets/`.

## 8. Public API and actual behavior

### PropertyTypeCard

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `"house"` | `"house"` | Icon type (currently only house) |
| `label` | `string` | `"House"` | Card label text |
| `selected` | `boolean` | `false` | Selected state |
| `onClick` | `() => void` | — | Click handler |
| `className` | `string` | — | Additional CSS classes |

### SleepCard

| Prop | Type | Default | Description |
|---|---|---|---|
| `bedType` | `SleepBedType` | `"queen-bed"` | Bed icon type |
| `title` | `string` | `"Bedroom 1"` | Card title |
| `subtitle` | `string` | `"1 queen bed"` | Card subtitle |
| `className` | `string` | — | Additional CSS classes |

### SleepAreaIcon

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `SleepBedType` | `"single-bed"` | Icon variant |
| `className` | `string` | — | Additional CSS classes |

Type: `"single-bed" | "crib" | "living-room" | "bunk-bed" | "queen-bed"`

### PropertyTypeIcon

| Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `PropertyIconType` | `"house"` | Icon variant |
| `className` | `string` | — | Additional CSS classes |

Type: `"house" | "apartment" | "guesthouse" | "hotel"`

## 9. Q&A and user decisions

| ID | Question | User answer | Status |
|---|---|---|---|
| Q-01 | Icon naming: separate or combined? | Separate components | resolved |
| Q-02 | Card API: interactive or display? | PropertyTypeCard interactive, SleepCard display | resolved |
| Q-03 | Nested parts confirmation | Confirmed: PropertyTypeCard→PropertyTypeIcon, SleepCard→SleepAreaIcon | resolved |

## 10. Verification plan

| Check | Expected result | Method |
|---|---|---|
| PropertyTypeCard states | All 5 states render correctly | Storybook stories |
| PropertyTypeCard click | onClick fires | Storybook play |
| SleepCard layout | Icon + title + subtitle positioned correctly | Storybook render |
| SleepAreaIcon variants | All 5 bed icons render | Storybook Matrix |
| PropertyTypeIcon variants | All 4 property icons render | Storybook Matrix |
| Type check | No TS errors | `pnpm typecheck` |
| Guard checks | No G1-G16 violations | `pnpm ds:guard` |

## 11. User review

- User decisions: Separate icon components; PropertyTypeCard interactive
- Approved revision: —
- Conditions before implementation: plan approval
