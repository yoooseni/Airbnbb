---
kind: component
components: [Dropdown, DropdownMenu, NavMenu]
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=233-1865
facts_complete: true
open_questions: 0
---

# Component Implementation Plan

> Facts, AI interpretations, and open questions are separated. No implementation files are modified before user approval.

## 1. Request and Rules

- Requested work: Implement 3 Figma designs as React components with Storybook stories, replacing the existing `src/components/Dropdown`
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/nodes/query time:
  - Drop Down: 233:1865, cache fresh
  - Menu / Open: 233:1943, cache fresh
  - Drop down / Open: 237:2184, cache fresh
- Target code/token version: current `src/tokens/tokens.css`

## 2. Component Roles and AI Interpretations

### DropDown (trigger field)

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma name "Drop Down"; 520×51 base; border frame with text + chevron icon | A dropdown trigger/input field that opens a menu when clicked | Confirmed |
| Clickable area | The entire border frame (520×51 without label, 520×69 with label) | The whole frame is clickable | Confirmed |
| Click/action | Not specified in Figma | Opens the associated DropdownMenu (controlled externally) | Confirmed (chosen in chat) |
| Keyboard/focus | Focus state exists (border: #222222) | Uses :focus-visible; Tab navigates to/from trigger | Confirmed |
| Disabled | Not shown in Figma | Native disabled prop; visual: opacity: 0.5 | Confirmed (chosen in chat) |

**Variants (Figma states):**
- State: Default / Hover / Focus / Loading
- Label: On / Off (label text above the field)
- Icon: On / Off (chevron icon on the right)

**Size variations by variant:**
| Label | Icon | Height |
|---|---|---|
| Off | Off | 51px |
| Off | On | 61px |
| On | Off | 69px |
| On | On | 69px (estimated) |

### DropdownMenu (selection menu)

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma name "Menu / Open"; 520×183; shows list of items with CC icons and done checkmarks | A dropdown selection menu showing available options | Confirmed |
| Click/action | Not specified; done icon suggests selection | Clicking an item selects it and closes the menu | Confirmed |
| Keyboard | Not shown | Arrow keys navigate, Enter selects, Escape closes | Confirmed |

**Structure:**
- White container with border (#B0B0B0) and rounded corners (8px)
- Items have: CC icon (left), text (center), done checkmark (right, for selected)
- Background: #F7F7F7 for item area
- Shadow: elevation-01

### NavMenu (navigation menu)

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma name "Drop down / Open"; 243×254; shows navigation links with divider | A navigation dropdown menu (like Airbnb's profile menu) | Confirmed |
| Click/action | Not specified | Items are links (href); clicking navigates | Confirmed |
| Keyboard | Not shown | Tab/Arrow keys navigate, Enter activates link | Confirmed |

**Structure:**
- White container with rounded corners (16px) and shadow
- Items: "Sign up" (semibold), "Log in" (regular), divider, "Host your home", "Host an experience", "Help" (regular)
- Divider: #DDDDDD horizontal line
- Padding: 24px

## 3. Existing Components and Change Scope

- Existing `src/components/Dropdown` will be replaced by new `DropDown` component
- Files to modify:
  - `src/components/Dropdown/Dropdown.tsx` → replace with new DropDown implementation
  - `src/components/Dropdown/Dropdown.css` → replace with new styles
  - `src/components/Dropdown/Dropdown.stories.tsx` → replace with new stories
- New components to create:
  - `src/components/DropdownMenu/DropdownMenu.tsx`
  - `src/components/DropdownMenu/DropdownMenu.css`
  - `src/components/DropdownMenu/DropdownMenu.stories.tsx`
  - `src/components/NavMenu/NavMenu.tsx`
  - `src/components/NavMenu/NavMenu.css`
  - `src/components/NavMenu/NavMenu.stories.tsx`

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| CC icon | CC icon | default | Menu / Open | none — drawn inside this part from the Figma SVG | confirmed |
| done icon | done | default | Menu / Open | none — drawn inside this part from the Figma SVG | confirmed |
| chevron icon | Icon | default | Drop Down variants | none — drawn inside this part from the Figma SVG | confirmed |
| ellipses | ellipses | default | Loading states | none — drawn inside this part from the Figma SVG | confirmed |
| divider line | Line 10 | default | Drop down / Open | none — drawn inside this part from the Figma SVG | confirmed |

- No Figma component instances found inside the requested nodes; all icons/decorations are drawn directly.

## 5. Figma States/Sizes Complete List

### DropDown (233:1865)

| Figma node / combination | Read basis | Event or persistent state | Applied area | Different from base | Icon presence | Code API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 233:1856: Default, Label=Off, Icon=Off | read | base state | root | base | chevron: no | CSS base | confirmed |
| 233:1858: Default, Label=Off, Icon=On | read | base + icon visible | root + chevron | +CC icon frame, +chevron | chevron: yes | prop `icon={true}` | confirmed |
| 233:1857: Default, Label=On, Icon=Off | read | base + label visible | root + label | +label text, text color: #717171 | chevron: no | prop `label="..."` | confirmed |
| 233:1862: Hover, Label=Off, Icon=On | read | :hover | root | same as Default+Icon=On | chevron: yes | CSS :hover | confirmed |
| 233:1859: Hover, Label=Off, Icon=Off | read | :hover | root | same as Default | chevron: no | CSS :hover | confirmed |
| 233:1861: Hover, Label=On, Icon=Off | read | :hover | root | same as Default+Label=On | chevron: no | CSS :hover | confirmed |
| 233:1864: Focus, Label=Off, Icon=On | read | :focus-visible | border | border: #222222 | chevron: yes | CSS :focus-visible | confirmed |
| 233:1854: Focus, Label=Off, Icon=Off | read | :focus-visible | border | border: #222222 | chevron: no | CSS :focus-visible | confirmed |
| 233:1855: Focus, Label=On, Icon=Off | read | :focus-visible | border | border: #222222, text: #717171 | chevron: no | CSS :focus-visible | confirmed |
| 233:1863: Loading, Label=On, Icon=Off | read | loading state | right side | ellipses icon replaces chevron | ellipses: yes | prop `loading={true}` | confirmed |
| 233:1860: Loading, Label=On, Icon=On | read | loading state | right side | ellipses icon | ellipses: yes | prop `loading={true}` | confirmed |
| 233:1853: Loading, Label=Off, Icon=Off | read | loading state | right side | ellipses icon | ellipses: yes | prop `loading={true}` | confirmed |

- Focus ring scope: The border frame itself changes to #222222 (not an outline ring)
- States not in Figma: Disabled (not shown)

### DropdownMenu (233:1943)

| Figma node / combination | Read basis | Event or persistent state | Applied area | Different from base | Icon presence | Code API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 233:1943: Menu / Open | read | open state | entire menu | base | CC icon, done icon | CSS base | confirmed |

- States not in Figma: Hover on items, keyboard focus on items, closed state (handled by parent)

### NavMenu (237:2184)

| Figma node / combination | Read basis | Event or persistent state | Applied area | Different from base | Icon presence | Code API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 237:2184: Drop down / Open | read | open state | entire menu | base | divider line | CSS base | confirmed |

- States not in Figma: Hover on items, keyboard focus, closed state

## 6. Color/Alpha/Token Mapping

### DropDown

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| border (default) | #B0B0B0 / Neutral 06 | neutral-06 | --color-text-disabled | var(--color-text-disabled) | confirmed | Same value |
| border (focus) | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | confirmed | Focus border |
| text (default) | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | confirmed | Main text |
| text (label on) | #717171 / Neutral 07 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | confirmed | Placeholder-like |

### DropdownMenu

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| container background | white / Shade 01 | shade-01 | --color-bg | var(--color-bg) | confirmed | |
| item area background | #F7F7F7 / Neutral 01 | neutral-01 | --color-surface | var(--color-surface) | confirmed | |
| border | #B0B0B0 / Neutral 06 | neutral-06 | --color-text-disabled | var(--color-text-disabled) | confirmed | |
| text | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | confirmed | |
| done icon | #5E5E5E / Neutral 08 | neutral-08 | --color-text-tertiary | var(--color-text-tertiary) | confirmed | Selected indicator |

### NavMenu

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| container background | white / Shade 01 | shade-01 | --color-bg | var(--color-bg) | confirmed | |
| text | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | confirmed | |
| divider | #DDDDDD / Neutral 03 | neutral-03 | --color-border | var(--color-border) | confirmed | |

## 7. Original Icons/Assets

| Asset / node | Source | Size/color/stroke | Appears in | Does not appear in | Status |
|---|---|---|---|---|---|
| imgIcon (chevron) | facts file | 16×16, stroke #222222 | All DropDown variants | Menu, NavMenu | confirmed |
| imgCcIcon | facts file | 42×31, stroke #B0B0B0 | DropDown (Icon=On), Menu / Open | NavMenu | confirmed |
| imgDone | facts file | 24×24, fill #5E5E5E | Menu / Open | DropDown, NavMenu | confirmed |
| imgEllipses | facts file | 36×8, circles: white/#B0B0B0/#222222 | DropDown Loading states | Menu, NavMenu | confirmed |
| imgLine10 | facts file | 243×1, stroke #DDDDDD | NavMenu | DropDown, Menu | confirmed |

## 8. Public API

### DropDown

| Prop / event | Basis | Default / allowed | Actual behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| label | Figma Label=On/Off | undefined / string | Shows label above field | N/A | confirmed |
| icon | Figma Icon=On/Off | true / boolean | Shows chevron icon | N/A | confirmed |
| loading | Figma Loading state | false / boolean | Shows ellipsis instead of chevron | N/A | confirmed |
| disabled | Inferred | false / boolean | Native disabled, opacity: 0.5 | Native disabled | confirmed |
| placeholder | Figma "Placeholder text" | undefined / string | Shows when no value | N/A | confirmed |
| value | Inferred | undefined / string | Controlled value | N/A | confirmed |
| defaultValue | Inferred | undefined / string | Uncontrolled default | N/A | confirmed |
| onValueChange | Inferred | undefined / function | Called when value changes | Enter/Space selects | confirmed |
| onClick | Inferred | undefined / function | Opens associated menu (controlled externally) | Enter/Space opens | confirmed |

### DropdownMenu

| Prop / event | Basis | Default / allowed | Actual behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| items | Figma menu items | [] / array | List of options | N/A | confirmed |
| selected | Figma done icon | undefined / string | Currently selected value | N/A | confirmed |
| onSelect | Inferred | undefined / function | Called when item selected | Enter selects | confirmed |

Note: Menu visibility is controlled by parent through conditional rendering.

### NavMenu

| Prop / event | Basis | Default / allowed | Actual behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| items | Figma menu items | [] / array | List of nav links | N/A | confirmed |
| dividers | Figma divider line | [] / number[] | Indices after which to show divider | N/A | confirmed |

## 9. Q&A and User Decisions

| ID | Open item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Disabled state visual for DropDown (not shown in Figma) | Options: reduced opacity, gray background, no change | Reduced opacity (chosen in chat) | resolved |
| Q-02 | Does DropDown click open the menu, or just fire onClick? | Options: opens menu (controlled externally), fires onClick only | Opens associated menu (chosen in chat) | resolved |
| Q-03 | Should DropdownMenu items support hover/focus visuals? (not in Figma) | Options: yes (add :hover/:focus styles), no (plain) | Yes, add hover/focus styles (chosen in chat) | resolved |
| Q-04 | How should DropdownMenu visibility be controlled? | Options: external open prop, internal state, both | External open prop (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Base state and canvas background | Match Figma | Computed style / Storybook | |
| All states/sizes | Match Figma dimensions/colors | Storybook matrix / ai:verify | |
| Icons and visibility | Correct icons in correct states | DOM / screenshot comparison | |
| Click/selection behavior | Menu opens, item selects | Storybook play fn() | |
| Keyboard/Tab/Focus | Tab navigates, Enter selects, Escape closes | Storybook play with keyboard | |
| Common rules | Pass all checks | pnpm ai:check, pnpm typecheck, pnpm ds:guard | |

Required commands: `pnpm ai:check <Name>`, `pnpm ai:verify <Name>`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User decisions recorded in Q&A
- Approved revision: (pending)
- Conditions before implementation: resolve open questions
