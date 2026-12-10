---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-2568
facts_complete: true
open_questions: 0
---

# Chip — 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Chips(234:2568)을 Chip 컴포넌트로 구현 + Storybook stories
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 §§1-5
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점: HtS9bMxdhQ0I4W43kETU48 · 234:2568 · 2026-11-26 · cache fresh
- 대상 코드·토큰 기준 버전: tokens.css (source ff769d964b4a7c81)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: pill-shaped chip with text "1", 5 states (Default/Hover/Pressed/Focus/Select). Taxonomy: Chip under Data Display. | 필터/선택용 칩. 클릭으로 선택 토글. | 확정 |
| 누를 수 있는 영역 | Figma: 59×40 pill, padding 20px/10px. Focus ring: outer 65×46 with 3px gap. | 전체 pill 영역이 clickable. | 확정 |
| 클릭/선택/열림 동작 | Figma states: Default ↔ Select. User chose toggle selection. | onClick toggles selected state. selected prop controls visual. | 확정 |
| 키보드·포커스 범위 | Focus state: 234:2563 shows outer ring #222 at 3px from chip edge. | Tab-focusable. :focus-visible shows outline. Enter/Space toggles. | 확정 |
| disabled 동작 | Figma에 disabled state 없음. | disabled prop 지원 (native). 시각은 Figma 없으므로 기본 disabled 스타일. | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: 없음 (새 구현)
- 기존 props·stories에서 확인한 지원 범위: N/A
- 기존 원본 수정 또는 새 부품이 필요한 이유: 새 컴포넌트
- 변경할 파일:
  - `src/components/Chip/Chip.tsx` (new)
  - `src/components/Chip/Chip.css` (new)
  - `src/components/Chip/Chip.stories.tsx` (new)
  - `src/components/Chip/index.ts` (new)
- 승인된 변경에서 영향받는 기존 사용처: 없음 (새 부품)

## 4. Nested parts

- Confirmed absence of nested instances: Figma facts에 자식 컴포넌트 인스턴스 없음. 텍스트("1")는 leaf <p> 요소.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 234:2567 · Default · 59×40 | facts base code | 초기 상태 | root | bg: #FFF, border: #DDD, text: #222 | 없음 | :base CSS | 확정 |
| 234:2565 · Hover · 59×40 | facts-234-2565.tsx | :hover | root border | border: #222 | 없음 | :hover CSS | 확정 |
| 234:2566 · Pressed · 53×35.93 | facts-234-2566.tsx | :active | root border | border: #222, size slightly smaller (Figma artifact) | 없음 | :active CSS | 확정 |
| 234:2563 · Focus · 65×46 | facts-234-2563.tsx | :focus-visible | outer ring | ring: #222 border, 3px gap from chip | 없음 | outline 2px solid + offset 2px | 확정 |
| 234:2564 · Select · 59×40 | facts-234-2564.tsx | [data-selected] | root bg/border, text | bg: #222, border: #222, text: #FFF | 없음 | .ds-chip--selected CSS | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: outer ring 65×46, 3px gap from 59×40 chip → outline: 2px solid var(--color-text), outline-offset: 2px
- Figma에 실제로 없는 상태·조합: disabled (no Figma source)
- 미조회/실패/잘린 응답: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root bg · Default | #FFFFFF / Shade 01 | shade-01 | --color-bg | var(--color-bg) | ✓ | — |
| root border · Default | #DDDDDD / Neutral 03 | neutral-03 | --color-border | var(--color-border) | ✓ | — |
| text · Default | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | — |
| root border · Hover | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | border uses text color on hover |
| root border · Pressed | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | same as hover |
| focus ring · Focus | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | outline color |
| root bg · Select | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | bg becomes dark |
| root border · Select | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | border matches bg |
| text · Select | #FFFFFF / Shade 01 | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | white text on dark bg |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: root bg = white (explicit fill), not inherited
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 이름과 역할 일치 (Shade 02 = text/shade, Shade 01 = bg/on-primary)
- 신규 token: 없음 — 모든 색이 기존 semantic token으로 매핑됨
- 토큰 생성 경로·검증 계획: CSS에서 semantic token만 참조, ai:check로 G1 검증

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| 없음 | — | — | — | — | 확인 (no SVG in any state) |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| selected | Figma Select state | false / boolean | Toggles visual to Select state colors | — | 확정 |
| onClick | Toggle behavior (user choice) | — | Toggles selected state internally if uncontrolled | Enter/Space fires click | 확정 |
| disabled | Standard pattern | false / boolean | Prevents interaction, applies disabled styling | Not focusable when disabled | 확정 |
| children | Figma text "1" | ReactNode | Chip label content | — | 확정 |
| className | Standard pattern | — | Additional CSS classes | — | 확정 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Component name: Figma "Chips" doesn't match taxonomy exactly | Chip (taxonomy match) / Chips (exact Figma) | Chip | resolved |
| Q-02 | Click behavior: Figma shows states but not behavior | Toggle / Click callback / Both | Toggle selection | resolved |
| Q-03 | Close button support | No close button / Optional close button | No close button | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | bg #FFF, border #DDD, text #222, 59×40 pill | computed style | ai:check pass |
| 모든 상태 | Hover: border #222. Pressed: border #222. Focus: outline ring. Select: bg #222, text #FFF. | CSS + Storybook stories | ai:verify pass |
| 아이콘과 노출 조건 | 없음 | N/A | N/A |
| 클릭·토글 기능 | Click toggles selected state | Storybook play with fn() assertion | ai:verify pass |
| disabled / Tab / Focus | Tab focuses, :focus-visible shows ring, disabled prevents all | Storybook play with keyboard | ai:verify pass |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, pnpm ds:guard | pass |

필수 명령: `pnpm ai:check Chip`, `pnpm ai:verify Chip`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 구현 요약

### CSS 구조
```
.ds-chip {
  /* Base: Default state */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: calc(var(--spacing) * 2.5) calc(var(--spacing) * 5);  /* 10px 20px */
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-full);
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-type-body-copy-14pt-regular);
  font-size: var(--text-type-body-copy-14pt-regular);
  font-weight: var(--font-weight-type-body-copy-14pt-regular);
  cursor: pointer;
  user-select: none;
  transition: all var(--duration-fast) var(--ease-standard);
}

.ds-chip:hover {
  border-color: var(--color-text);
}

.ds-chip:active {
  border-color: var(--color-text);
}

.ds-chip:focus-visible {
  outline: 2px solid var(--color-text);
  outline-offset: 2px;
}

.ds-chip--selected {
  background: var(--color-text);
  border-color: var(--color-text);
  color: var(--color-on-primary);
}

.ds-chip:disabled {
  color: var(--color-text-disabled);
  cursor: not-allowed;
  border-color: var(--color-border);
  background: var(--color-bg);
}
```

### React API
```tsx
interface ChipProps extends HTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}
```

- Uses `<button>` for native keyboard/click support
- Internal state for uncontrolled toggle (when onClick not prevented)
- `aria-pressed` for selected state accessibility

### Stories
- Default: base chip
- Selected: selected state
- Hover/Pressed/Focus: CSS pseudo-states via play function
- Disabled: disabled state
- Matrix: all states side by side

## 12. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
  - Name: Chip (chosen in chat)
  - Behavior: Toggle selection (chosen in chat)
  - Close button: No (chosen in chat)
- 승인한 revision: —
- 구현 전에 남은 조건: 사용자 승인 필요
