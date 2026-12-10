---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=238-2378
facts_complete: true
open_questions: 0
---

# Card — 구현 계획

> Figma Airbnb UI Kit의 Card 컴포넌트 (6 variants). Listing, Reservation, Confirmation, Discount, Sleep, Map card를 포함한다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Card 컴포넌트의 6개 variant 모두 구현 + Storybook 업데이트
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점: HtS9bMxdhQ0I4W43kETU48 / 238:2378 / 2026-11-19 cached read
- 대상 코드·토큰 기준 버전: tokens.css current (includes --gradient-card-1)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: 6 variants — listing card, reservation, confirmation, discount, sleep, map | 하나의 Card 컴포넌트 with `cardType` prop. 각 variant는 고유 레이아웃 | 확정 |
| 누를 수 있는 영역 | Heart icon on all variants; Reserve button on Reservation Card | Heart = `<button>` with toggle; Reserve = `<button>` with onClick | 확정 |
| 클릭/선택/열림 동작 | Heart has fill+stroke in Figma (toggle-like) | `onFavoriteToggle(isFavorited: boolean)` callback; `isFavorited` prop controls visual | 확정 (chosen in chat) |
| 키보드·포커스 범위 | Figma에 명시적 focus ring 없음 | Heart button, Reserve button, Map expand button 각각 `:focus-visible` ring | 확정 |
| disabled 동작 | Figma에 disabled 상태 없음 | 기본 HTML disabled 지원. Figma 시각 없음 | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Card (starter generic wrapper — children만 받음)
- 기존 props·stories에서 확인한 지원 범위: `CardProps extends HTMLAttributes<HTMLDivElement>` + children
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma 디자인이 구조적으로 다르므로 전면 재작성 필요
- 변경할 파일:
  - `src/components/Card/Card.tsx` — 6 variants with cardType prop
  - `src/components/Card/Card.css` — variant-specific styles
  - `src/components/Card/Card.stories.tsx` — all 6 variant stories + matrix
  - `src/components/Card/Card.figma.tsx` — update Code Connect
  - `src/tokens/tokens.css` — add --color-text-tertiary
  - `.ds/semantic.json` — add text-tertiary mapping
- 승인된 변경에서 영향받는 기존 사용처: Card를 import 하는 다른 컴포넌트 확인 필요 (현재 없음)

## 4. Nested parts

이 Card 파트는 Figma 인스턴스를 포함하지 않는다. 모든 서브 요소(하트, 별, 캐러셀 도트 등)는 이 파트 내부에 직접 그려지며, 기존 kit 컴포넌트의 인스턴스가 아니다.

- Confirmed absence of nested instances: Facts file의 "Inner layers" 섹션에 기록된 것은 gradient (238:2418) 뿐이며, 이것은 이 파트 자신의 코드에서 그려진다 (내부 레이어). Figma 인스턴스(다른 컴포넌트 세트의 인스턴스)는 없다.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 크기 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2494 Default Card | 303×387 | 기본 | image(287px) + heart + info + star + carousel dots | base | imgHeart, imgStar1, imgGroup1 | cardType="default" | ✓ |
| 238:2379 Sleep Card | 319×268 | 기본 | image(212px) + title + subtitle (no heart, no dots visible) | image 높이 다름, content 다름 | none unique | cardType="sleep" | ✓ |
| 238:2383 Reservation Card | 373×532 | 기본 | border card, price header, date pickers, gradient Reserve button, price breakdown | 완전히 다른 레이아웃 | imgLine16, imgRectangle2, imgLine17, imgEllipse16 | cardType="reservation" | ✓ |
| 238:2420 Reservation Confirmation Card | 477×509 | 기본 | border+shadow card, small image, title, reviews, price details | 완전히 다른 레이아웃 | imgLine20, img56683A2F..., imgImage7(PNG) | cardType="confirmation" | ✓ |
| 238:2461 Discount Card | 324×429 | 기본 | image(308px) + Superhost badge + strikethrough price + heart + dots | image 더 높음, badge 추가, 가격 구조 다름 | imgHeart, imgLine16(diff), imgEllipse16, imgStar1, imgGroup1 | cardType="discount" | ✓ |
| 238:2517 Map Card | 327×289 | 기본 | full image(289px) + bottom bar(78px) + expand button + heart | 완전히 다른 레이아웃 | imgHeart, imgStar1, imgGroup1, imgEllipse16, imgGroup12 | cardType="map" | ✓ |

- Focus 링이 감싸는 정확한 범위: Heart button, Reserve button, Map expand button 각각. `:focus-visible` with 2px solid --color-primary, offset 2px.
- Figma에 실제로 없는 상태·조합: hover/active/disabled 시각 없음.
- 미조회/실패/잘린 응답: imgImage7 is a PNG (not SVG) — will be loaded as `<img>` from the Figma asset server URL during development.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 비고 |
|---|---|---|---|---|---|---|
| Default image bg | #B0B0B0 | neutral-06 | --color-text-disabled | var(--color-text-disabled) | ✓ | placeholder |
| Primary text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | titles, prices |
| Subtitle/dates | #5E5E5E | neutral-08 | **--color-text-tertiary (NEW)** | var(--color-text-tertiary) | ✓ → new | park names, dates, room info |
| Sleep image bg | #B0B0B0 | neutral-06 | --color-text-disabled | var(--color-text-disabled) | ✓ | |
| Reservation border | #DDDDDD | neutral-03 | --color-border | var(--color-border) | ✓ | |
| Discount amount | #008A05 | discounts | --color-success | var(--color-success) | ✓ | |
| Date labels | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | CHECK-IN, CHECKOUT, GUESTS |
| Date box border | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | |
| Reserve btn text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | |
| Confirmation border | #DDDDDD | neutral-03 | --color-border | var(--color-border) | ✓ | |
| Confirmation shadow | #0000001F offset 0,6 r16 | — | --shadow-elevation-03 | var(--shadow-elevation-03) | ✓ | |
| Map card bg | #B0B0B0 | neutral-06 | --color-text-disabled | var(--color-text-disabled) | ✓ | |
| Confirmation title bg | #B0B0B0 | neutral-06 | --color-text-disabled | var(--color-text-disabled) | ✓ | small image placeholder |

**새 토큰:**
- `--color-text-tertiary: var(--color-neutral-08)` — third level of text hierarchy (subtitles, dates, supplementary info). Value: #5E5E5E.

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: image placeholder bg (#B0B0B0)는 --color-text-disabled와 동일한 값/역할. Reserve button의 gradient는 --gradient-card-1 사용.
- 같은 값의 후보가 여러 개일 때 선택 근거: 모든 색이 정확한 Figma semantic variable 매핑을 가짐. #5E5E5E만 새 토큰 필요 (사용자 승인 완료).
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: #5E5E5E ≠ #717171 (기존 --color-text-secondary). Figma에서 다른 primitive (neutral-08 vs neutral-07).
- 토큰 생성 경로: .ds/semantic.json에 "text-tertiary": "neutral-08" 추가 → pnpm ds:tokens 실행.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 SVG | 크기·색 | 나타나는 상태 | 확인 여부 |
|---|---|---|---|---|
| imgHeart | Inline SVG (path with stroke white, fill #222222 @ 0.3 opacity) | 24×24 | All 6 variants | ✓ |
| imgStar1 | Inline SVG (star path, fill #222222) | 14×13.4 | Default, Sleep, Reservation, Confirmation, Discount, Map | ✓ |
| imgGroup1 | Inline SVG (5 circles: 1 white + 4 #DDDDDD) | 49×6 | Default, Sleep, Discount, Map | ✓ |
| imgLine16 (Reservation) | Inline SVG (line stroke #717171) | 57×2 | Reservation | ✓ |
| imgEllipse16 (Reservation) | Inline SVG (circle fill #222222) | 2×2 | Reservation | ✓ |
| imgRectangle2 | Inline SVG (rect with stroke #717171, rounded bottom) | 325×56 | Reservation | ✓ |
| imgLine17 | Inline SVG (line stroke #DDDDDD) | 325×1 | Reservation | ✓ |
| imgLine20 | Inline SVG (line stroke #DDDDDD) | 429×1 | Confirmation | ✓ |
| img56683A2F... | Inline SVG (Airbnb protection logo, multicolor) | 67×14 | Confirmation | ✓ |
| imgEllipse16 (shared) | Inline SVG (circle fill #5E5E5E) | 2×2 | Discount, Map, Confirmation | ✓ |
| imgGroup12 | Inline SVG (circle bg #222222 @ 0.3 + X icon white) | 24×24 | Map | ✓ |
| imgLine16 (Discount) | Inline SVG (line stroke #5E5E5E) | 37×1 | Discount | ✓ |
| imgImage7 | PNG (photo) | 12×15 | Confirmation | ✓ (as `<img>` src) |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| cardType | Figma variant property | "default" · "sleep" · "reservation" · "confirmation" · "discount" · "map" | 레이아웃 전환 | — | ✓ |
| isFavorited | Heart toggle state | false | Heart visual 변경 (filled/unfilled) | — | ✓ (chosen in chat) |
| onFavoriteToggle | Heart click callback | (favorited: boolean) => void | toggle favorite | `<button>` + keyboard | ✓ (chosen in chat) |
| onReserveClick | Reserve button click | () => void | Reservation only | `<button>` + keyboard | ✓ |
| title | Listing title text | "" | Default/Sleep/Discount/Map | — | ✓ |
| subtitle | Location/park text | "" | Default/Discount | — | ✓ |
| dates | Date range text | "" | Default/Sleep/Discount/Map | — | ✓ |
| price | Nightly price text | "" | All variants | — | ✓ |
| rating | Star rating value | undefined | Default/Sleep/Reservation/Confirmation/Discount/Map | — | ✓ |
| reviewCount | Review count text | undefined | Default/Discount/Map | — | ✓ |
| className | Standard | undefined | Additional CSS classes | — | ✓ |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Heart icon behavior | Interactive toggle / Decorative only | Interactive toggle | ✓ resolved |
| Q-02 | #5E5E5E color mapping | Add --color-text-tertiary / Map to --color-text-secondary | Add --color-text-tertiary | ✓ resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 6개 variant 모두 정확한 크기·색·텍스트 | Storybook render + computed style | ai:verify pass |
| 모든 상태·크기 | 각 variant Figma 치수 일치 | 원본 대조 | ai:check pass |
| 아이콘과 노출 조건 | Heart/Star/Dots correct SVG | DOM inspection | ai:verify pass |
| Heart toggle | Click toggles visual + calls callback | Storybook play with fn() | play function pass |
| Reserve button | Click calls onReserveClick | Storybook play with fn() | play function pass |
| Token addition | --color-text-tertiary exists and resolves to #5E5E5E | CSS inspection | tokens.css check |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck + pnpm ds:guard | pass |

필수 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 사용자 검토

- Q-01 Heart icon → Interactive toggle (chosen in chat)
- Q-02 #5E5E5E color → Add --color-text-tertiary (chosen in chat)
- 승인한 revision: pending
- 구현 전에 남은 조건: plan approval
