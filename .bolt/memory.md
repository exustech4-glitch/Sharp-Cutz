# Project memory

## Product intent & audience

- Barbershop booking site in Benin City (Nigeria); audience is local customers booking haircuts.
- Core flow: browse haircut styles visually → book directly from a style card.
- Requested feature: a "Styles" gallery section showing photos of different cuts (e.g., kids' cuts, shop cuts, home service), each with a "Book this style" button that opens the booking form pre-filled with the matching service and style.

## Brand personality & voice

- Warm, local, approachable barbershop feel; service-oriented language ("Book this style").
- Existing homepage tone already established — new sections should match it.

## Visual design & UX direction

- Homepage structure (existing): "Our cuts" section (3 cards: Shop cuts, Kids' cuts, Home service, each with "Book this cut"), plus a "Best times to come" section.
- New gallery section to sit between "Our cuts" and "Best times to come".
- Gallery pattern: grid of style cards — photo, style name, short description, "Book this style" button.
- Match existing fonts, spacing, and reveal-on-scroll animations already used on the site.
- Aesthetic leans dark/warm (stock photos should be matched to this look).
- UX principle: pre-fill reduces booking friction; customer can still change the service after pre-fill. Generic "Book now" buttons elsewhere remain unfilled.

## Decisions, constraints & rationale

- Booking form pre-fills the Service dropdown based on the style's category and writes the style name into the note field so the barber knows the exact request.
- Booking record should store the chosen style alongside the service (visibility into which style was requested).
- Image-generation feature is not available on the current plan — plan is free stock photos as placeholders, swappable for real work photos later.
- Not yet building — still in planning/alignment phase this turn.

## Open questions & assumptions

- Which styles to include in the gallery? (suggested defaults: wave cut, afro, fade, lineup, kids' cut — awaiting user's list or approval).
- Should the gallery be a new separate section or replace the existing "Our cuts" section? (proposed: separate, after "Our cuts").
- Stock photos for now, or user-provided photos of their own work?
- Assumption: existing booking modal/form can be extended to carry a style field without breaking current flows.