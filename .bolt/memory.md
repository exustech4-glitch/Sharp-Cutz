# Project memory

## Product intent & audience

- Barbershop booking site in Benin City (Nigeria); audience is local customers booking haircuts.
- Core flow: browse haircut styles visually → book directly from a style card.
- "Styles" gallery section showing photos of different cuts, each with a "Book this style" button that opens the booking form pre-filled with the matching service and style.

## Brand personality & voice

- Warm, local, approachable barbershop feel; service-oriented language ("Book this style").
- Existing homepage tone already established — new sections should match it.

## Visual design & UX direction

- Homepage structure (existing): "Our cuts" section (3 cards: Shop cuts, Kids' cuts, Home service, each with "Book this cut"), plus a "Best times to come" section. Gallery sits between them, proposed as "Our styles".
- Navbar: no hamburger/dropdown — all section links spelled out directly in the top bar (Cuts, Styles, Find us) with one-tap anchor scrolling; a "Book now" button and the theme toggle stay visible in the bar, not hidden in a menu.
- On small screens, plan is a single swipeable row of spelled-out links (pending user confirmation vs. shrinking text to fit).
- Gallery pattern: grid of style cards — photo, style name, short description, "Book this style" button.
- Match existing fonts, spacing, and reveal-on-scroll animations.
- Aesthetic leans dark/warm; stock photos matched to this look.
- UX principle: pre-fill reduces booking friction; customer can still change the service after pre-fill. Generic "Book now" buttons elsewhere open the form unfilled.

## Decisions, constraints & rationale

- Booking form pre-fills the Service dropdown based on the style's category and writes the style name into the note field so the barber knows the exact request.
- Booking record stores the chosen style alongside the service (visibility into which style was requested).
- Image-generation feature unavailable on current plan — free stock photos as placeholders, swappable for real work photos later.
- Remove hamburger menu in favor of always-visible links: fewer taps, matches user's explicit request.
- Plan includes saving a project conventions skill (`.bolt/skills/sharp-cutz-conventions/SKILL.md`) capturing navbar, gallery/booking, photo style, and section order patterns; draft to be shown to user before finalizing.
- Still in planning/alignment phase this turn.

## Open questions & assumptions

- Mobile navbar behavior: swipeable single row vs. shrunk text to fit without swiping — awaiting user's choice.
- Which styles to include in the gallery? (suggested defaults: wave cut, afro, fade, lineup, kids' cut — awaiting user's list or approval).
- Stock photos for now, or user-provided photos of their own work?
- Assumption: existing booking modal/form can be extended to carry a style field without breaking current flows.