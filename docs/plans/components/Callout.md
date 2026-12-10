---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=235-2641
facts_complete: true
open_questions: 0
---

# Callout — 구현 계획

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma의 Callouts 컴포넌트(node 235:2641)를 구현하고 Storybook에 추가
- 읽은 공통 규칙: `docs/ai-component-workflow.md`
- 읽은 스펙: `docs/ai-design-system-spec.md`
- Figma 파일·노드·조회 시점: HtS9bMxdhQ0I4W43kETU48 / 235:2641 / 2026-11-26 / fresh
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (2026-11-26 기준)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: "Callouts" — 2개 변형(Property Highlight, Cancelation)을 가진 정보 카드. 시각적 강조가 있는 텍스트 컨테이너. | Airbnb 스타일의 정보 강조 카드. Property Highlight는 희소성 메시지를, Cancelation은 예약 취소 정보를 표시. | 확정 — "Callout", display-only |
| 누를 수 있는 영역 | Figma에 hover/pressed/focus 링 표시 없음 | 없음 — 순수 표시 전용 | 확정 — interactive 아님 |
| 클릭/선택/열림 동작 | Figma에 인터랙션 상태 없음 | 없음 | 확정 |
| 키보드·포커스 범위 | Figma에 포커스 상태 없음 | 포커스 링 없음, Tab으로 이동 불가 | 확정 |
| disabled 동작 | Figma에 disabled 상태 없음 | 해당 없음 | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: 없음 — Notification이 가장 유사하지만 구조와 목적이 다름
- 기존 props·stories에서 확인한 지원 범위: 해당 없음
- 기존 원본 수정 또는 새 부품이 필요한 이유: 새 부품 생성
- 변경할 파일:
  - `src/components/Callout/Callout.tsx` (신규)
  - `src/components/Callout/Callout.css` (신규)
  - `src/components/Callout/Callout.stories.tsx` (신규)
  - `src/components/Callout/index.ts` (신규)
- 승인된 변경에서 영향받는 기존 사용처: 없음 (새 컴포넌트)

## 4. Nested parts

- Confirmed absence of nested instances: Figma part 안에 컴포넌트 인스턴스가 없음. "Callout Icons"(235:2614)는 이 part 내부에 그려지는 레이어이며 별도 부품이 아님 (facts에서 "Inner layers"로 확인).

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 235:2640 Property Highlight | facts file — 349×86 | 지속 상태 (variant) | root: white bg, 1px border #DDD, 12px radius, 24px padding, flex row, 8px gap | 없음 | 있음 — imgGroup1 SVG (32×32 영역) | `variant="highlight"` | 확정 |
| 235:2639 Cancelation | facts file — 361×165 | 지속 상태 (variant) | root: white bg, 1px border #DDD, 12px radius, 24px padding, flex column, 24px gap | 구조 다름: title + image row + text stack | 없음 (image slot 있음) | `variant="cancelation"` | 확정 |

- Focus 링이 감싸는 정확한 범위와 근거: 없음 — display-only 컴포넌트
- Figma에 실제로 없는 상태·조합: hover, active, focus, disabled — 의도적으로 없음
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root background / base | #FFFFFF / Shade 01 | shade-01 | --color-bg | var(--color-bg) | ✓ | — |
| root border / base | #DDDDDD / Neutral 03 | neutral-03 | --color-border | var(--color-border) | ✓ | — |
| text (both variants) | #222222 / Shade 02 | shade-02 | --color-text | var(--color-text) | ✓ | — |
| CANCELED label text | #C13515 / Error 02 | error-02 | --color-danger | var(--color-danger) | ✓ | — |
| icon fill (Property Highlight) | #F6D7DF / Accent 01 | accent-01 | --color-warning | var(--color-warning) | ✓ | Figma 변수 이름 그대로 매핑 |
| icon stroke (Property Highlight) | #D03660 / Accent 02 | accent-02 | --color-primary-active | var(--color-primary-active) | ✓ | Figma 변수 이름 그대로 매핑 |
| thumbnail placeholder bg (Cancelation) | #DDDDDD / Neutral 03 | neutral-03 | --color-border | var(--color-border) | ✓ | 플레이스홀더 배경으로 border 토큰 재활용 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: root 배경은 #FFFFFF(--color-bg). 소비자가 페이지 배경을 제공.
- 같은 값의 후보가 여러 개일 때 선택 근거: 모든 색이 동일한 Figma 변수 이름을 가지며, 의미 토큰도 1:1 대응.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 신규 토큰 불필요 — 모든 값이 기존 semantic 토큰으로 처리 가능.
- 토큰 생성 경로·검증 계획: 기존 토큰만 사용. 새 토큰 생성 없음.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgGroup1 (house icon) | facts file SVG — 30.88×30.39 viewBox | fill #F6D7DF(--color-warning), stroke #D03660(--color-primary-active), strokeWidth 2.38/1.19 | Property Highlight (235:2640) | Cancelation (235:2639) | 확인 — SVG JSX로 변환 |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma Property 1 | `"highlight"` \| `"cancelation"`, 기본값 `"highlight"` | 시각적 구조 전환 | 해당 없음 | 확정 |
| image | Cancelation 변형의 108×72 썸네일 영역 | `ReactNode`, 선택 | cancelation 변형의 썸네일 슬롯. highlight에서는 무시 | 해당 없음 | 확정 — ReactNode slot |
| title | Cancelation 변형의 제목 "Your reservation" | `ReactNode`, 선택 | cancelation 변형의 제목 텍스트 | 해당 없음 | 확정 |
| children | Property Highlight의 rich text, Cancelation의 하위 텍스트 | `ReactNode` | variant에 따라 다른 위치에 렌더링 | 해당 없음 | 확정 |
| className | 표준 HTML | `string`, 선택 | root 요소에 추가 class | 해당 없음 | 확정 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 컴포넌트 이름과 상호작용 필요 여부 | Callout display-only / Callout interactive / InfoCard display-only | Callout — display only (chosen in chat) | resolved |
| Q-02 | Cancelation 변형의 썸네일 영역 처리 | image ReactNode slot / gray placeholder only / imageSrc URL string | image prop as ReactNode slot (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | white bg, #DDD border, 12px radius | computed style 확인 | `pnpm ai:check Callout` 통과 |
| 모든 variant | Property Highlight 349×86, Cancelation 361×165 | Storybook Matrix story 렌더 | `pnpm ai:verify Callout` 통과 |
| 아이콘과 노출 조건 | imgGroup1 SVG가 highlight에서만 표시 | DOM 확인 | `pnpm ai:verify Callout` 통과 |
| image slot | cancelation에서 ReactNode가 108×72 영역에 렌더 | Storybook story 확인 | `pnpm ai:verify Callout` 통과 |
| 토큰 사용 | 모든 색이 semantic 토큰 참조 | CSS 검사 | `pnpm ds:guard` 통과 |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | `pnpm typecheck`, `pnpm ds:guard` | 통과 |

필수 명령: `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
  - Q-01: Callout — display only (chosen in chat)
  - Q-02: image prop as ReactNode slot (chosen in chat)
- 승인한 revision:
- 구현 전에 남은 조건: plan status approved 필요
