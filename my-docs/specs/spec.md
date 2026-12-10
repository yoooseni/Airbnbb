# Spec

## User stories

### Story 1 — Browse the home page (Priority: P1)

As a visitor, I want to see stays in Seoul, my reservations and service categories so that I can find a place to stay.

Why P1: The home page is the first page people see.

Acceptance scenarios:

1. Given I open the site, When I look at the home page, Then I see a hero with service tabs and a search bar, 4 reservation cards, 12 stay cards with filter chips, an inspiration section and a footer.
2. Given I am on the home page, When I click a service tab, Then that tab becomes selected. Nothing else changes.
3. Given I am on the home page, When I click a chip ("Hotels", "Motel", "Guesthouse", "Resort"), Then that chip becomes selected. The cards don't change.
4. Given I am on the home page, When I click a heart on a stay card, Then the heart toggles between full and empty. Not saved after reload.

### Story 2 — Search stays by place (Priority: P1)

As a visitor, I want to type a place in the search bar and see matching stays so that I can find where I want to go.

Why P1: Search is the main way to find stays.

Acceptance scenarios:

1. Given I am on the home page, When I type a place in "Where" and press the search button, Then only the stay cards with that place are shown.
2. Given no stay matches the place I typed, When I press the search button, Then I see "No stays found."

### Story 3 — View listing details (Priority: P1)

As a visitor, I want to see a listing's photos, details, bedrooms and price so that I can decide whether to book it.

Why P1: The listing detail page is where visitors decide whether to book.

Acceptance scenarios:

1. Given I am on the listing detail page, When I look at the page, Then I see the listing title, photos, summary, guest favourite badge, highlights, description, bedrooms and the reservation card with price.
2. Given I am on the listing detail page, When I click the "저장" heart button, Then the heart toggles between full and empty. The choice is not saved after the page reloads.
3. Given I am on the listing detail page, When I click the "Reserve" link on the reservation card, Then I go to /booking.

### Story 4 — Confirm a booking (Priority: P1)

As a visitor, I want to choose a payment option and see a booking summary so that I can confirm my reservation.

Why P1: The booking flow is how visitors complete their reservation.

Acceptance scenarios:

1. Given I am on the booking page, When I look at the page, Then I see three payment choices, a step-by-step flow, and a summary card with the stay details and price.
2. Given I am on the booking page, When I click a payment choice, Then that choice becomes selected. Only one choice is selected at a time. No choice is selected when the page opens.
3. Given I have selected a payment choice, When I click "Next", Then I see "Thanks! This is a demo. No payment was made."

## Edge cases

- No stay matches the search: show "No stays found." (from: "If there are none, show 'No stays found.'").
- No payment choice selected when "Next" is clicked: show the demo message anyway (from: the document says "Next" shows the demo message).

## Functional requirements

- FR-001: The site MUST display a home page with a hero (service tabs, search bar), reservations, stay cards with filter chips, inspiration and footer.
- FR-002: The search bar MUST filter stay cards by place name. If no stay matches, it MUST show "No stays found."
- FR-003: The site MUST display a listing detail page with photos, title, summary, highlights, description, bedrooms and a reservation card.
- FR-004: The site MUST display a booking confirmation page with payment choices, step boxes and a summary card.
- FR-005: The "저장" heart button on the listing detail page MUST toggle between full and empty when clicked.
- FR-006: The heart on a home page stay card MUST toggle between full and empty when clicked.
- FR-007: The "Reserve" link on the listing detail page MUST go to /booking.
- FR-008: The back button on the booking page MUST go to /listing.
- FR-009: The logo on every page MUST go to /.
- FR-010: All interactive elements marked "nothing, just shows it" MUST be display-only with no action.

## Key entities

- Stay card: place, location text, dates, price per night, rating. All 12 cards are the same for now: "Groveland, California" · "Yosemite National Park" · "Oct 23 - 28" · "$289 night" · "4.91". No picture.
- Reservation card: stay name, status ("CANCELED"), reservation code. All 4 cards are the same: "tiny house, tiny farm" · "CANCELED" · "XMPQKAPZ6D". No picture.
- Listing: title, photos (5), summary text, description, rating, review count, price lines, bedrooms (2), highlights (5 rows).
- Bedroom: name, bed type, picture.
- Payment choice: title, small text, amount.
- Price breakdown: nightly rate, nights, discount, cleaning fee, service fee, total.

## Success criteria

- SC-001: A visitor can browse stays, reservations and inspiration on the home page.
- SC-002: A visitor can search for stays by place name and see matching results or "No stays found."
- SC-003: A visitor can view a listing's photos, details and price on the listing detail page.
- SC-004: A visitor can select a payment choice on the booking page.
- SC-005: A visitor sees the demo confirmation message after clicking "Next".

## Clarifications

### Session 2026-12-10

- Q: What is the name of this project? → A: Stay Booking Site (chosen in chat)
- Q: Who are the main users? → A: Travellers looking for short-term stays (chosen in chat)
- Q: Three missing kit parts (photo gallery, guest favourite box, highlight rows)? → A: Leave them out for now (chosen in chat)
- Q: Pictures for all sections? → A: No pictures for now (chosen in chat)
- Q: Home page content? → A: Leave the Home page out for now (chosen in chat)
- Q: Voice and tone? → A: Friendly and clear (chosen in chat)
- Q: Mood words? → A: Clean, modern, welcoming (chosen in chat)
- Q: Token intent? → A: Leave it out for now — decide after Figma import (chosen in chat)

### Session 2026-12-10 (update)

- Home page (page-1-home.md) is now filled in: 6 sections, search, reservation cards, 12 stay cards, filter chips, inspiration, footer.
- Figma links on all 3 pages updated to new file (rLCgzGDM6Gz0q07oc7RvjS).
- Added Story 1 (Browse home page) and Story 2 (Search stays by place). Renumbered existing stories to 3 and 4.
- Added FR-001, FR-002, FR-006 for home page. Renumbered existing FRs.
- Added key entities: Stay card, Reservation card.
- Added SC-001, SC-002 for home page. Renumbered existing SCs.
- Q: Inspiration tabs (8 tabs, no kit part)? → A: Leave them out for now (chosen in chat)
- Q: When to get exact Figma words for inspiration tabs, places and footer links? → A: When we bring in Figma colors (chosen in chat)
