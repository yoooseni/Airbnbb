---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=208-2159
facts_complete: true
open_questions: 0
---

# TextInput — Figma "Inputs" 구현 계획

> Figma 컴포넌트 이름 "Inputs"는 기존 kit 이름과 정확히 일치하지 않으므로, 기존 `TextInput`을 업데이트한다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Inputs" (208:2159) 디자인에 맞게 기존 TextInput을 재구현하고 Storybook을 업데이트한다.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점: HtS9bMxdhQ0I4W43kETU48 / 208:2159 / 2026-11-26 / 캐시
- 대상 코드·토큰 기준 버전: tokens.css (source f248f0aafaa6db1d)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: "Inputs" — 텍스트 입력 필드. label, field, helper text, trailing icon, error message 조합 | 기존 TextInput을 Figma 디자인에 맞게 재구현 | 확정 |
| 누를 수 있는 영역 | 입력 필드 전체가 포커스 영역. trailing icon은 별도 클릭 영역 없음 (장식/표시용) | endContent는 표시 전용, 클릭 이벤트 없음 | 확정 |
| 클릭/선택/열림 동작 | `<input>` 클릭 시 포커스. Figma에 dropdown/picker 동작 없음 | 일반 text input과 동일. click은 focus만 발생 | 확정 |
| 키보드·포커스 범위 | Tab으로 포커스 진입 → `:focus-visible` → border 2px | Tab 순서: label → input → (endContent에 button이 있으면 button) → helper text는 포커스 안 받음 | 확정 |
| disabled 동작 | Figma에 disabled 변형 없음 | 기존 disabled 속성 유지. Figma에 없는 시각은 기본 스타일 + `cursor: not-allowed` | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/TextInput/TextInput.tsx`, `.css`, `.stories.tsx`
- 기존 props: `size (sm|md|lg)`, `invalid`, `helperText`, `label`, `className`, `children` + native input props
- 변경할 파일:
  - `src/components/TextInput/TextInput.tsx` — 구조 변경 (field wrapper 추가, endContent 지원)
  - `src/components/TextInput/TextInput.css` — Figma 시각에 맞게 전면 재작성
  - `src/components/TextInput/TextInput.stories.tsx` — Figma 변형 매트릭스 스토리 추가
  - `src/tokens/tokens.css` — `--color-danger-bg` 시맨틱 토큰 추가
- 변경 이유: 기존 CSS는 Figma와 다른 border 색상/두께, hover 색상, error bg, 구조(field wrapper 없음)
- 승인된 변경에서 영향받는 기존 사용처: `size` prop 제거 — 기존 consumer에서 size 사용 시 수정 필요

## 4. Nested parts

Figma 인스턴스 직접 포함 없음. trailing icon과 error icon은 이 부품 안에서 처리.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Calendar today | — | — | Icon=on variants | none — drawn inside this part from the Figma SVG (endContent slot로 제공) | confirmed |
| Vector (error) | — | — | Status=Error variants | none — drawn inside this part from the Figma SVG | confirmed |

- endContent slot: 소비자가 `<Icon />` 또는 SVG를 `endContent` prop으로 전달. Figma의 calendar icon은 예시.
- Error icon: `invalid=true`일 때 helper text 영역에 자동 표시. Figma SVG를 inline으로 사용.

## 5. Figma 상태·크기 전체 목록

### State × Status 매트릭스

| State \ Status | Default | Error |
|---|---|---|
| Default | border: 1px text-disabled | border: 1px danger, bg: danger-bg |
| Hover | border: 1px text-disabled (변화 없음) | border: 1px danger, bg: danger-bg |
| Focus | border: 2px text | border: 2px danger (bg 없음) |
| Filled | border: 2px text, text color → text | border: 2px danger, text color → text (bg 없음) |

### Label / Helper Text / Icon 조합에 따른 구조

| Label | Helper Text | Icon | 높이 (Default, px) | 구조 |
|---|---|---|---|---|
| off | off | off | 51 | field only (padding 16px vertical) |
| on | off | off | 61 | label + field (padding 12px) |
| off | on | off | 84 | field + helper (gap 12px) |
| on | on | off | 92 | label + field + helper |
| off | off | on | 51 | field only (icon inside) |
| on | off | on | 61 | label + field with icon |
| off | on | on | 84 | field with icon + helper |
| on | on | on | 92 | label + field with icon + helper |
| on | on (error) | on | 90 | label + field(error) + error message |

- Error 상태: helper text 대신 error message (14px, danger 색, warning icon 포함)
- Error box 높이: label on = 65px (border 1px + padding 12+12 + label 12 + gap 4 + input 19)
- Error message: 12px gap + 17px (icon 16 + text 14)

### CSS 상태 매핑

| Figma State | CSS 조건 | 적용 영역 |
|---|---|---|
| Default | (base) | `.ds-textinput__field-wrapper` |
| Hover | `:hover:not(:focus-within):not(:disabled)` | field-wrapper |
| Focus | `:focus-within` | field-wrapper |
| Filled | `:not(:focus-within):has(input:not(:placeholder-shown))` | field-wrapper |
| Error Default | `[data-invalid]` | field-wrapper |
| Error Hover | `[data-invalid]:hover:not(:focus-within)` | field-wrapper |
| Error Focus | `[data-invalid]:focus-within` | field-wrapper |
| Error Filled | `[data-invalid]:not(:focus-within):has(input:not(:placeholder-shown))` | field-wrapper |

- Focus 링이 감싸는 정확한 범위: field wrapper 전체 (label + input row + endContent)
- Figma에 실제로 없는 상태: disabled (기존 코드에서 유지, Figma 기반 아님)

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | CSS 값 | 값·역할 일치 여부 |
|---|---|---|---|---|---|
| Default border | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ |
| Focus/Filled border (default) | #222222 | shade-02 | text | `var(--color-text)` | ✓ |
| Error border | #C13515 | error-02 | danger | `var(--color-danger)` | ✓ |
| Error bg (Default/Hover error) | #FEF8F6 | error-01 | danger-bg (신규) | `var(--color-danger-bg)` | 신규 매핑 |
| Label text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ |
| Placeholder text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ |
| Filled input text | #222222 | shade-02 | text | `var(--color-text)` | ✓ |
| Helper text (default) | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ |
| Error message text | #C13515 | error-02 | danger | `var(--color-danger)` | ✓ |
| Error icon fill | #C13515 | error-02 | danger | `var(--color-danger)` | ✓ |
| Trailing icon (default) | #222222 (calendar) | shade-02 | text | `currentColor` (slot) | ✓ |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: error bg (#FEF8F6)는 input box 배경. error focus/filled에는 bg 없음 (transparent).
- 신규 token `--color-danger-bg: var(--color-error-01)` — 시맨틱 토큰으로 매핑.
- 토큰 생성 경로: tokens.css의 Semantic 섹션에 1줄 추가.

## 7. 원본 아이콘·asset

| asset | 원본 경로 | 크기·색 | 나타나는 상태 | 확인 여부 |
|---|---|---|---|---|
| Calendar today (endContent 예시) | http://localhost:3845/assets/8b0cc0a000a80cf2aec36e7ce82937dd11c1c478.svg | 16×16, fill #222222 | Icon=on variants | ✓ |
| Calendar today (alt) | http://localhost:3845/assets/6e644eeca89dc382f5e665e4dc349a3c9343bdf0.svg | 16×16 | Icon=on (no-label variants) | ✓ |
| Vector (error warning) | http://localhost:3845/assets/868c79c8f4d2a42d208405e4768c35339ae0b138.svg | 16×16, fill #C13515 | Status=Error variants | ✓ |
| Line2 (cursor) | http://localhost:3845/assets/def73d198a5c6398b7a9d7c3b54f2c3ee0c219f1.svg | 19×1, rotated 90° | Filled variants | ✓ — cursor는 브라우저가 렌더링, Figma SVG 불필요 |

- endContent slot: calendar icon은 예시. 소비자가 원하는 icon을 `endContent` prop으로 전달.
- Error icon: warning circle SVG를 invalid 상태에서 자동 표시. inline SVG로 구현.

## 8. 공개 API와 실제 기능

| prop | 근거 | 기본값·허용값 | 실제 동작 | 키보드·disabled 처리 |
|---|---|---|---|---|
| `label` | Figma Label=on/off | `string?` | Label 표시. 없으면 DOM에 렌더링 안 함 | — |
| `helperText` | Figma Helper Text=on/off | `string?` | Helper text 표시. invalid 시 error message로 전환 | — |
| `invalid` | Figma Status=Error | `boolean`, default `false` | Error 시각 (border, bg, error message, error icon) | aria-invalid 전달 |
| `endContent` | Figma Icon=on/off | `ReactNode?` | Input row 끝에 표시 (calendar 등) | — |
| `placeholder` | Figma "Placeholder text" | `string?` | Input placeholder | — |
| `disabled` | 기존 API 유지 | `boolean`, default `false` | opacity, cursor, pointer-events 차단 | native disabled |
| `onChange` | native input | `function?` | input 값 변경 | — |
| `onFocus/onBlur` | native input | `function?` | focus/blur 이벤트 | — |
| `className` | 기존 API | `string?` | Root wrapper에 추가 | — |
| `id` | 기존 API | `string?` | label-input 연결 | — |
| `ref` | 기존 API | `Ref<HTMLInputElement>` | input 요소 참조 | — |

- 제거: `size` prop (Figma에 size 변형 없음. 기존 sm/md/lg는 Figma와 무관)
- 추가: `endContent` prop (trailing icon slot)
- Filled state는 prop이 아님 — CSS `:placeholder-shown`으로 자동 감지

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma 이름 "Inputs"가 기존 kit 이름과 불일치 | TextInput 업데이트 / 새 컴포넌트 | TextInput 업데이트 | resolved |
| Q-02 | Icon=on의 icon이 generic slot인지 date picker 전용 | Generic slot / Date picker only | Generic slot (endContent) | resolved |
| Q-03 | Error bg #FEF8F6 토큰 매핑 | 새 시맨틱 토큰 / primitive 직접 사용 | --color-danger-bg 추가 | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | border: 1px text-disabled, bg transparent | computed style | border-color = --color-text-disabled |
| Focus 상태 | border: 2px text | :focus-visible 후 computed style | border-color = --color-text, width = 2px |
| Filled 상태 | border: 2px text, text color = text | 값 입력 후 computed style | border-color = --color-text, color = --color-text |
| Error Default | border: 1px danger, bg: danger-bg | invalid=true computed style | border-color = --color-danger, bg = --color-danger-bg |
| Error Focus | border: 2px danger, bg transparent | invalid + focus | border-color = --color-danger, bg = transparent |
| Label 유무 | 12px text-secondary / 없음 | DOM 확인 | label 태그 유무 |
| Helper text / Error message | helper: 14px text-secondary / error: 14px danger + icon | DOM + computed style | 색·크기 일치 |
| endContent | Icon=on 시 trailing icon 표시 | DOM 확인 | endContent 렌더링 |
| Hover | Default state와 동일 (변화 없음) | pointer hover | border 변화 없음 |
| disabled | cursor: not-allowed, 입력 불가 | disabled 속성 | computed cursor |
| Tab / Focus | Tab으로 input 포커스, 2px border | 실제 Tab 키 | :focus-visible 작동 |
| Nested parts identity | N/A (nested kit parts 없음) | — | — |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | `pnpm ai:check TextInput`, `pnpm typecheck`, `pnpm ds:guard` | 통과 |

필수 명령: `pnpm ai:check TextInput`, `pnpm ai:verify TextInput`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 구현 요약

### 파일 변경 목록

1. **`src/tokens/tokens.css`** — `--color-danger-bg: var(--color-error-01);` 추가
2. **`src/components/TextInput/TextInput.tsx`** — 전면 재작성:
   - `size` prop 제거
   - `endContent` prop 추가
   - field wrapper 구조 추가 (border/bg를 field wrapper에)
   - error icon inline SVG
   - `placeholder=" "` technique for `:placeholder-shown`
3. **`src/components/TextInput/TextInput.css`** — 전면 재작성:
   - Figma 토큰 매핑 기반 스타일
   - 상태별 border/bg/text-color
4. **`src/components/TextInput/TextInput.stories.tsx`** — Figma 변형 매트릭스 업데이트

### CSS 구조

```
.ds-textinput                     → root (flex-col, gap 12px)
.ds-textinput__label              → label (12px, text-secondary)
.ds-textinput__field-wrapper      → border + bg + radius + padding (상태별 시각)
.ds-textinput__field-row          → flex row (input + endContent)
.ds-textinput__input              → transparent input (reset)
.ds-textinput__end-content        → trailing icon slot
.ds-textinput__help               → helper text (14px, text-secondary)
.ds-textinput__help--invalid      → error message (14px, danger, + error icon)
```

### 상태 CSS 의사클래스

```css
/* Default */
.ds-textinput__field-wrapper { border: 1px solid var(--color-text-disabled); }

/* Hover — Figma: Default와 동일 (변화 없음) */

/* Focus */
.ds-textinput__field-wrapper:focus-within { border-width: 2px; border-color: var(--color-text); }

/* Filled (has value, not focused) */
.ds-textinput__field-wrapper:not(:focus-within):has(.ds-textinput__input:not(:placeholder-shown)) {
  border-width: 2px; border-color: var(--color-text);
}

/* Error Default */
.ds-textinput__field-wrapper[data-invalid] { border-color: var(--color-danger); background: var(--color-danger-bg); }

/* Error Focus */
.ds-textinput__field-wrapper[data-invalid]:focus-within { border-color: var(--color-danger); background: transparent; }

/* Error Filled */
.ds-textinput__field-wrapper[data-invalid]:not(:focus-within):has(.ds-textinput__input:not(:placeholder-shown)) {
  border-color: var(--color-danger); background: transparent;
}
```

## 12. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
  - Q-01: TextInput 업데이트 (chosen in chat)
  - Q-02: Generic icon slot (chosen in chat)
  - Q-03: --color-danger-bg 추가 (chosen in chat)
- 승인한 revision: —
- 구현 전에 남은 조건: 승인 대기
