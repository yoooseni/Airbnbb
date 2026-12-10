# Plan

## Design system (Storybook)

### Brand

- Figma file: Home — https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=389-2752&m=dev · Listing Detail — https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=812-393&m=dev · Booking — https://www.figma.com/design/rLCgzGDM6Gz0q07oc7RvjS/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=812-1056&m=dev
- Mood words: Clean, modern, welcoming

### Token intent

- Main action: _(decide after bringing in Figma tokens)_
- Text: _(decide after bringing in Figma tokens)_
- Notes from the documents: Colors and fonts always come from the Figma file through the kit's tokens.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Link | Header navigation ("Become a Host"), footer links, "Show original", "Full policy", "GBP", "Price breakdown", "리스팅 신고하기" | Story 1, Story 3, Story 4 / FR-001, FR-003, FR-004 |
| IconButton | Header globe button, menu button, "공유하기" button, back button, heart on stay cards | Story 1, Story 3, Story 4 / FR-001, FR-003, FR-004 |
| Button | Search button, "저장" heart, "Reserve", "Next", "Change", "사진 모두 보기", "Show more", "Show more" (inspiration) | Story 1, Story 2, Story 3, Story 4 / FR-001, FR-002, FR-003, FR-004 |
| Card | Reservation cards, stay cards, bedroom cards, booking summary card | Story 1, Story 3, Story 4 / FR-001, FR-003, FR-004 |
| Chip | Stay in Seoul filter chips ("Hotels", "Motel", "Guesthouse", "Resort") | Story 1 / FR-001 |
| ContentSwitcher | Hero service tabs ("All", "Homes", "Hotels", "Experiences", "Services") | Story 1 / FR-001 |
| Search | Hero search bar ("Where", "Check-in", "Check-out", "Who") | Story 1, Story 2 / FR-001, FR-002 |
| RadioButton | Step 1 payment choices | Story 4 / FR-004 |
| ProgressIndicator | Step 1 / 2 / 3 booking steps | Story 4 / FR-004 |

Parts needed but not in the kit (left out for now):

- Photo gallery (1 big + 4 small in 2×2) — no kit part
- Guest favourite box — no kit part
- Highlight rows (picture + title + text) — no kit part
- Inspiration tabs (8 tabs) — no kit part, left out for now

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | The first page people see. Search bar, reservations and stays in Seoul | Story 1, Story 2 / FR-001, FR-002 |
| ListingDetail | /listing | Listing Detail | Showing one stay with its photos, details, bedrooms and price | Story 3 / FR-003 |
| Booking | /booking | Booking Confirmation | Showing the steps to confirm and pay, next to a summary of the stay and its price | Story 4 / FR-004 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton | Logo. Right: "Become a Host", globe icon, menu button with profile picture |
| Hero | Text, ContentSwitcher, Search, Button | "Start Your Trip with Airbnb". 5 service tabs: "All" (selected), "Homes", "Hotels", "Experiences", "Services". Search bar: "Where", "Check-in", "Check-out", "Who", round search button |
| Your reservations | Card | 4 reservation cards in a row (scrolls sideways). Each: "Your reservation", "CANCELED", "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D". No pictures |
| Stay in Seoul | Chip, Card, IconButton | "Stay in Seoul". 4 chips: "Hotels" (selected), "Motel", "Guesthouse", "Resort". 12 stay cards (all the same): "Groveland, California" · "Yosemite National Park" · "Oct 23 - 28" · "$289 night" · "4.91". No pictures |
| Inspiration | Text, Button | "Inspiration for future getaways". 8 tabs (left out for now — will fill in from Figma when bringing in colors). Place list (will fill in from Figma). "Show more" button |
| Footer | Link, Text | 3 columns: "Support", "Hosting", "Airbnb" (exact links will fill in from Figma when bringing in colors). "© 2026 Airbnb, Inc." |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton | Logo picture. Search pill: "Anywhere", "Any week", "Add guests", round search button. Right: "Become a Host", globe icon, menu with profile picture |
| Title row | IconButton, Button | "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길". "공유하기" button, "저장" button |
| Photo gallery | — | 1 big picture left, 4 small in 2 rows of 2 right. "사진 모두 보기" button. No pictures for now |
| Summary and guest favourite | — | "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms". Guest favourite box: "Guest favourite" between two leaf pictures, "One of the most loved homes on Airbnb, according to guests", "4.98" with 5 stars, "487" "Reviews" |
| Highlights | — | 5 rows (picture + title + text): "Top 10% of homes" · "This home is highly ranked based on ratings, reviews and reliability." / "Near Anmok Beach" · "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." / "Roomy home with a full kitchen" · "A roomy private home with a full kitchen gives your group space to cook and settle in." / "Guests praise the cleanliness" · "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home." / Host name · "Superhost · 6 years hosting". "Learn more about summaries" with info icon. No pictures for now |
| Translation notice and about this place | Button | Grey box: "Some info has been automatically translated." with "Show original" link. Description lines: "This is' stay 2572 ', located on the way to Anmok Coffee Street." / "We will try to provide a complete 'rest' for our guests." / "Stay 2572 provides a 40-pyeong space used by the host as a private house." / "(This is for 4 people)". "Show more" button |
| Where you'll sleep | Card | "Where you'll sleep". 2 bedroom cards: "Bedroom 1" · "1 queen bed" / "Bedroom 2" · "1 queen bed". No pictures for now |
| Reservation card | Button, Link | Old price "$500" crossed out, "$440" "night", "4.99", "337 reviews". "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest". "Reserve" button. "You won't be charged yet". Price lines: "500 x 5 nights · $2,500" / "Long stay discount · -$300" / "Cleaning fee · $200" / "Service fee · $0". "Total before taxes" "$2,400". "리스팅 신고하기" link with flag icon |
| Inspiration and Footer | — | Same as the Home page (Inspiration and Footer sections) |

#### Booking (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton | Logo picture. Right: "Become a Host", globe icon, menu with profile picture |
| Title row | IconButton | Round back button with arrow. "Confirm and pay" |
| Step 1 — Choose when to pay | RadioButton, Button | "1. Choose when to pay". Choices: "Pay £340.91 now" / "Pay £0 now" · "£340.91 charged on 13 Jan 2027. No extra fees. More info" / "Pay in 3 payments with Klarna" · "3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info". "Next" button |
| Step 2 and Step 3 | ProgressIndicator | "2. Add a payment method". "3. Review your reservation" |
| Summary card | Card, Link, Button | No stay picture for now. "STAY 2572", "4.98 (487)", "Guest favourite". "Free cancellation" "Cancel before 21 January for a full refund." with "Full policy" link. "Dates" "22–24 Jan 2027" with "Change" button. "Guests" "1 adult" with "Change" button. "Price details". "Total" with "GBP" link. "Price breakdown" link. Price lines: "2 nights x £170.46 · £340.91" / "Total · £340.91" |
| Notice | — | "Rare find! This place is usually booked" with diamond picture |
| Inspiration and Footer | — | Same as the Home page (Inspiration and Footer sections) |

### Data and actions

**Home**

- Header, logo: goes to /.
- Hero, service tabs: the clicked tab becomes selected. Nothing else changes. (Demo)
- Hero, "Where": type a place. When the search button is pressed, show only stay cards with that place. If none match, show "No stays found." (Demo)
- Hero, "Check-in", "Check-out", "Who": display-only.
- Your reservations, reservation cards: the row scrolls sideways. Clicking a card does nothing.
- Stay in Seoul, chips: the clicked chip becomes selected. The cards don't change. (Demo)
- Stay in Seoul, heart on a stay card: toggles full or empty when clicked. Not saved. (Demo)
- Stay in Seoul, stay card: nothing for now — will link to the listing page later.
- Inspiration, tabs: the clicked tab becomes selected. The list stays the same. (Demo)
- Header buttons, place links, "Show more", footer links: display-only.

**Listing Detail**

- "저장" heart button: toggles full or empty when clicked. Not saved after reload. (Demo)
- "Reserve" link: goes to /booking.
- All other interactive elements: display-only, no action.

**Booking**

- Step 1, a choice: the clicked choice becomes selected. Only one at a time. No choice selected when the page opens. (Demo)
- Step 1, "Next" button: shows "Thanks! This is a demo. No payment was made."
- Back button: goes to /listing.
- All other interactive elements: display-only, no action.
