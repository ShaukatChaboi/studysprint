# Ticket 4: Polished UI

**Depends on:** Ticket 3  
**Delivers:** Calm, phone-usable study UI with a clear visual direction.

## Visual direction

Calm study app. Warm off-white background, one strong accent colour (terracotta), a big readable card in the centre of study mode that flips to show the answer, and clear **Got it** / **Missed it** buttons. Must work on a phone screen.

## Scope

- Consistent layout shell (header with StudySprint title, readable type).
- Home, deck detail, and study screens styled to the direction above.
- Study card flip interaction; large tap targets for Got it / Missed it.
- No new npm packages without asking.

## Acceptance

- Usable at ~390px width.
- Study card is the visual focus; buttons are obvious.
- `npm test` and `npm run build` still pass.
