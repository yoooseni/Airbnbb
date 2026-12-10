---
kind: component
component: Checkbox
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=209-1419
facts_complete: true
open_questions: 0
---

# Checkbox — 구현 계획

> 기존 `Checkbox` 컴포넌트를 Figma "Checkboxes with labels" 디자인에 맞춰 업데이트한다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Checkboxes with labels" (209:1419)를 구현하고 Storybook에 올린다
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점: HtS9bMxdhQ0I4W43kETU48 / 209:1419 / 2026-11-26 / cache
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (현재), `src/components/Checkbox/` (기존 starter)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자 확정 |
|---|---|---|---|
| 부품의 역할 | Figma: 선택/해제 가능한 옵션 목록 항목. "Shared room" 예시 | 폼 입력 요소. 네이티브 `<input type="checkbox">`로 접근성·키보드 처리 | 확인 |
| 누를 수 있는 영역 | Figma: 전체 행(label+box)이 클릭 영역. box만 24×24 | `<label>` 전체가 클릭 영역. box는 시각 요소 | 확인 |
| 클릭/선택/열림 동작 | Figma: Status=Checked/Unchecked 토글 | `checked` state 토글. 네이티브 checkbox input 사용 | 확인 |
| 키보드·포커스 범위 | Figma Focus 상태: 32×32 outer ring (border-2 #222 rounded-8px) + 24×24 inner (border #222 rounded-4px) | `:focus-visible` 시 outer ring 표시. Tab으로 이동, Space로 토글 | 확인 |
| disabled 동작 | Figma에 disabled 변형 없음 | 기존 starter의 `disabled` 지원 유지 (native disabled) | 확인 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Checkbox/Checkbox.tsx` (starter)
- 기존 props: `indeterminate`, `invalid`, `label`, `children`, 표준 input props
- 기존 원본 수정이 필요한 이유: starter는 native `accent-color` 사용 → Figma는 custom visual box (filled bg + SVG checkmark). size/description 미지원
- 변경할 파일: `Checkbox.tsx`, `Checkbox.css`, `Checkbox.stories.tsx`
- 승인된 변경에서 영향받는 기존 사용처: 없음 (starter consumer 없음 확인 필요)

## 4. Nested parts

The Figma "Checkboxes" (208:3769) instance is the inner visual box layer of this composite, not a separate kit component import. It is drawn directly inside the Checkbox component.

- Confirmed: The "Checkboxes" instance is the custom visual box (24×24, border, rounded-4px, checked fill + checkmark). It is rendered inline as part of this component's markup, not imported from a separate kit part.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3816 · Default·Unchecked·Medium·SubText On | facts base | 기본 상태 | box 24×24, bg white, border #C2C2C2 1px, rounded-4px | 없음 | 없음 | CSS default | 확정 |
| 208:3829 · Default·Checked·Medium·SubText On | facts-208-3829 | checked 지속 | box bg #222222, white checkmark SVG | fill 변경, SVG 추가 | checkmark SVG | `:checked` | 확정 |
| 208:3828 · Hover·Unchecked·Medium·SubText On | facts-208-3828 | `:hover` | border #222222 | border 색만 변경 | 없음 | `:hover` | 확정 |
| 208:3874 · Hover·Checked·Medium·SubText On | facts-208-3874 | `:hover` + checked | border #222222, bg #222222 | hover border | checkmark SVG | `:hover:checked` | 확정 |
| 208:3873 · Focus·Unchecked·Medium·SubText On | facts-208-3873 | `:focus-visible` | outer ring 32×32 border-2 #222 rounded-8px, inner 24×24 border #222 rounded-4px | ring 구조 추가 | 없음 | `:focus-visible` | 확정 |
| 208:3872 · Focus·Checked·Medium·SubText On | facts-208-3872 | `:focus-visible` + checked | outer ring + checked bg | ring + fill | checkmark SVG (focus용 variant) | `:focus-visible:checked` | 확정 |
| 213:1757 · Default·Unchecked·Small·SubText Off | facts-213-1757 | 기본 상태 (small) | box 동일, label 12px, items-center | text size | 없음 | `size="small"` | 확정 |
| 213:1819 · Default·Checked·Small·SubText Off | facts-213-1819 | checked (small) | box bg #222, checkmark | fill + SVG | checkmark SVG | `:checked` + small | 확정 |
| 213:1818 · Hover·Unchecked·Small | facts-213-1818 | `:hover` (small) | border #222 | border 변경 | 없음 | `:hover` + small | 확정 |
| 213:1817 · Hover·Checked·Small | facts-213-1817 | `:hover:checked` (small) | border #222, bg #222 | border + fill | checkmark SVG | `:hover:checked` + small | 확정 |
| 213:1816 · Focus·Unchecked·Small | facts-213-1816 | `:focus-visible` (small) | outer ring 동일 | ring 추가 | 없음 | `:focus-visible` + small | 확정 |
| 213:1815 · Focus·Checked·Small | facts-213-1815 | `:focus-visible:checked` (small) | ring + checked | ring + fill | checkmark SVG | `:focus-visible:checked` + small | 확정 |
| 208:4023 · Default·Unchecked·Medium·SubText Off | facts-208-4023 | 기본 (medium no sub) | box 동일, label 16px만 | 없음 | 없음 | `description` 없음 | 확정 |
| 208:4026 · Default·Checked·Medium·SubText Off | facts-208-4026 | checked (medium no sub) | bg #222, checkmark | fill + SVG | checkmark SVG | `:checked` | 확정 |
| 208:4027 · Hover·Unchecked·Medium·SubText Off | facts-208-4027 | `:hover` (medium no sub) | border #222 | border 변경 | 없음 | `:hover` | 확정 |
| 208:4025 · Hover·Checked·Medium·SubText Off | facts-208-4025 | `:hover:checked` (medium no sub) | border #222, bg #222 | border + fill | checkmark SVG | `:hover:checked` | 확정 |
| 208:4024 · Focus·Unchecked·Medium·SubText Off | facts-208-4024 | `:focus-visible` (medium no sub) | ring 추가 | ring | 없음 | `:focus-visible` | 확정 |
| 208:4022 · Focus·Checked·Medium·SubText Off | facts-208-4022 | `:focus-visible:checked` (medium no sub) | ring + checked | ring + fill | checkmark SVG | `:focus-visible:checked` | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: outer 32×32 box (border-2px #222222 rounded-8px), inner 24×24 box (border-1px #222222 rounded-4px). 4px gap between them. facts-208-3873에서 확인.
- Figma에 실제로 없는 상태·조합: Disabled 상태는 Figma에 없음. 기존 starter의 disabled 지원은 유지.
- 미조회/실패/잘린 응답: 없음. 모든 18개 변형 조회 완료.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 |
|---|---|---|---|---|---|
| Box border (default) | #C2C2C2 / 1.0 | --color-neutral-05 | --color-border-strong | var(--color-border-strong) | 일치 |
| Label text | #222222 / 1.0 | --color-shade-02 | --color-text | var(--color-text) | 일치 |
| Sub-text | #5E5E5E / 1.0 | --color-neutral-08 | --color-text-tertiary | var(--color-text-tertiary) | 일치 |
| Box border (hover unchecked) | #222222 / 1.0 | --color-shade-02 | --color-text | var(--color-text) | 일치 (hover border) |
| Box fill (checked) | #222222 / 1.0 | --color-shade-02 | --color-text | var(--color-text) | 일치 |
| Checkmark | #FFFFFF / 1.0 | --color-shade-01 | --color-on-primary | var(--color-on-primary) | 일치 |
| Focus ring border | #222222 / 1.0 | --color-shade-02 | --color-text | var(--color-text) | 일치 |
| Focus ring bg (outer gap area) | #FFFFFF / 1.0 | --color-shade-01 | --color-bg | var(--color-bg) | 일치 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 컴포넌트 box 내부는 white (unchecked) 또는 #222 (checked). 부모 배경은 별개.
- 같은 값의 후보가 여러 개일 때 선택 근거: 모든 색이 기존 semantic token과 정확히 일치. 새 token 불필요.
- 신규 token: 없음. 기존 token으로 모두 처리 가능.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 | 크기·색·stroke | 나타나는 상태 | 확인 여부 |
|---|---|---|---|---|
| Checkmark SVG (checked state) | facts file SVG (imgProperty1DefaultProperty2Checked) | 24×24, fill #222222 box, white check path | Checked (all sizes/states) | 확인 |
| Checkmark SVG (focus checked) | facts file SVG (imgCheckbox) | 24×24, fill #222222 box, white check path | Focus+Checked | 확인 |

- 두 SVG는 시각적으로 동일 (path 데이터 동일). mask/clipPath ID만 다름. 하나만 사용.
- Simplified checkmark path for JSX: `M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z` (fill white, within 24×24 viewBox)

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `checked` | Figma Status | controlled: undefined, uncontrolled by native | checkbox toggle | Space key | 확인 |
| `onChange` | native input | `(e) => void` | checked state 변경 | native | 확인 |
| `size` | Figma Size variant | `"medium"` (default), `"small"` | text size/alignment 변경 | N/A | 확인 |
| `label` | 기존 + Figma label text | `string` | primary text | N/A | 확인 |
| `description` | Figma Sub Text | `string \| undefined` | sub-text below label | N/A | 확인 |
| `indeterminate` | 기존 starter | `false` | DOM indeterminate 설정 | native | 확인 |
| `invalid` | 기존 starter | `false` | error styling | native | 확인 |
| `disabled` | native input | `false` | disabled styling | native disabled | 확인 |
| `id` | 기존 | auto-generated | label-input 연결 | N/A | 확인 |
| `className` | 기존 | `undefined` | root element class | N/A | 확인 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma 이름 "Checkboxes with labels" ≠ 기존 "Checkbox" | Keep "Checkbox" / Rename | Keep "Checkbox" (chosen in chat) | 해결 |
| Q-02 | 기존 indeterminate/invalid props (Figma에 없음) | Keep both / Remove / Keep invalid only | Keep both (chosen in chat) | 해결 |
| Q-03 | Nested "Checkboxes" (208:3769)의 정체 | Inner box layer / Separate kit component | Inner box layer — drawn inside this part (chosen in chat) | 해결 |

## 10. 구현 방법

### 구조
```
<label class="ds-checkbox ds-checkbox--medium">
  <input type="checkbox" class="ds-checkbox__input" />
  <span class="ds-checkbox__box">
    <svg class="ds-checkbox__check">...</svg>
  </span>
  <span class="ds-checkbox__content">
    <span class="ds-checkbox__label">Label text</span>
    <span class="ds-checkbox__description">Description text</span>
  </span>
</label>
```

### 핵심 CSS 규칙
- `.ds-checkbox`: inline-flex, gap 12px, items-start (medium) / items-center (small)
- `.ds-checkbox__input`: position absolute, opacity 0, pointer-events none (hidden but accessible)
- `.ds-checkbox__box`: 24×24, border 1px solid var(--color-border-strong), rounded var(--radius-sm), bg var(--color-bg), flex none
- `.ds-checkbox__box` when checked: bg var(--color-text), border-color var(--color-text)
- `.ds-checkbox__check`: SVG, white fill, visible only when checked
- `:hover` → box border-color: var(--color-text)
- `:focus-visible` → outer ring via box-shadow or wrapper (32×32, border 2px, rounded 8px)
- Small: font-size var(--text-type-body-copy-12pt-regular), medium label: var(--text-type-body-copy-16pt-regular), description: var(--text-type-body-copy-14pt-regular)

### Focus ring 구현
- focus-visible 시 `.ds-checkbox__box` 앞에 outer ring 요소 필요
- box-shadow로 outer ring 구현: `0 0 0 4px var(--color-bg), 0 0 0 6px var(--color-text)` (4px gap + 2px border)
- 또는 wrapper span으로 구현 (Figma 구조와 정확히 일치)

## 11. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | white bg, #C2C2C2 border box | computed style | ai:check 통과 |
| 모든 상태·크기 | 18개 변형 모두 일치 | ai:verify + 실제 포인터·키보드 | play 함수 + CSS |
| 아이콘과 노출 조건 | checked일 때만 checkmark SVG | DOM 확인 | `:checked` CSS |
| 클릭·입력·선택 등 기능 | toggle checked | play with userEvent | fn() assertion |
| disabled / Tab / Focus | Tab 이동, focus-visible ring, Space toggle | 실제 키보드 | play with Tab |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, ds:guard | 통과 로그 |

필수 명령: `pnpm ai:check Checkbox`, `pnpm ai:verify Checkbox`, `pnpm typecheck`, `pnpm ds:guard`

## 12. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-03 모두 해결
- 승인한 revision: (미승인)
- 구현 전에 남은 조건: 승인 필요
