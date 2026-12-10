---
kind: tokens
revision: 4
status: approved
source_url: https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=245-3518&m=dev
palette_hash: da576d8bb07f6255680502075a8164ec181aa9d382fd0fb4bc2b062e6e393d17
content_hash: 442def1c2ff40f3ab409e4f829d06d7ad592a8706ef2484fee914314e8346e95
open_questions: 0
---
# Color Role Plan — Airbnb UI Kit

Student Figma file/node and query time:
- Source: Airbnb UI Kit (Community)
- Node: 245:3518 (Colors)
- Imported: 2026-11-19

Figma에 이미 선언된 semantic 역할은 아래 표에 중복 지정하지 않는다.
표의 primitive 이름과 값은 학생 토큰 계산 결과에서 가져온다. 여러 역할에 같은 primitive를 쓰려면 각각 이유를 제시한다.
노드 칸에는 가져온 Figma 노드 번호(예: `0:1`, `.ds/figma-variables.json`의 `nodes` 중 하나)를 적는다. `figma-white` 같은 변수 id를 적지 않는다.
Figma에 같은 이름의 semantic 역할로 선언되지 않은 매핑은 AI의 제안이다.

<!-- token-mappings:start -->
| Role | Primitive | Figma Node | Value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White background for pages (Shade 01) |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Light gray for cards and surfaces (Neutral 01) |
| surface-raised | neutral-02 | 245:3518 | #EBEBEB | Slightly darker for raised elements (Neutral 02) |
| border | neutral-03 | 245:3518 | #DDDDDD | Default border color (Neutral 03) |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Stronger border for emphasis (Neutral 05) |
| text | shade-02 | 245:3518 | #222222 | Primary text color (Shade 02) |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary/muted text (Neutral 07) |
| text-tertiary | neutral-08 | 245:3518 | #5E5E5E | Tertiary text for subtitles/dates (Neutral 08) |
| text-disabled | neutral-06 | 245:3518 | #B0B0B0 | Disabled text color (Neutral 06) |
| primary | primary-01 | 245:3518 | #F6475F | Airbnb red for primary actions (Primary 01) |
| primary-hover | primary-02 | 245:3518 | #FF385C | Hover state for primary buttons (Primary 02) |
| primary-active | accent-02 | 245:3518 | #D03660 | Active/pressed state, darker red (Accent 02) |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on primary background |
| danger | error-02 | 245:3518 | #C13515 | Error and danger color (Error 02) |
| success | discounts | 245:3518 | #008A05 | Success and positive feedback (Discounts) |
| warning | accent-01 | 245:3518 | #F6D7DF | Warning color — light pink, no amber in palette (Accent 01) |
| info | link | 245:3518 | #004CC4 | Informational and link color (Link) |
| track | neutral-04 | 245:3518 | #D3D3D3 | Progress/slider track background (Neutral 04) — needed by Reviews component |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 13.35:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.09:1 | warning |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.05:1 | pass |
| text-tertiary | surface-raised | 5.44:1 | pass |
| text-disabled | bg | 2.17:1 | disabled (exempt) |
| text-disabled | surface | 2.02:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.82:1 | disabled (exempt) |
| on-primary | primary | 3.51:1 | warning |
| on-primary | primary-hover | 3.52:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 1.34:1 | warning |
| warning | surface | 1.25:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Student Review

- Q: Use the recommended role mappings above? → A: Use these roles (AI proposal, chosen in chat)
- Student decisions and reasons: Accepted all 16 role mappings as recommended.
- open_questions set to 0 after recording the student's actual chat answer.
- `pnpm ds:apply-token-plan --prepare` computes contrast and hashes; it does not approve.
- After prepare, AI summarizes role→color in chat and asks "Approve revision N" / "Change something".
- Only after student chooses approval does AI set `status: approved` and run `pnpm ds:apply-token-plan`.
