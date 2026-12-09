# First Anniversary Website

## Experience
- Replace the starter screen at `/` with a playful passcode entry for the three sections: Sunil (2603), Dimple (0302), and Us (0326).
- Give each section its own animal personality, animated cursor/effects, distinct color palettes, and optional click sounds. Keep interactions usable on touch screens and respect reduced-motion settings.
- Build Sunil’s profile page, a separately locked Polaroid page (2006), and a final voice-message page (2636). Keep that final page unavailable until **12:00 AM on January 1, 2027, Asia/Kolkata**; before then show a warm “under construction” state.
- Build Dimple’s profile and letter, a separately locked framed-photo page (3207), and a small hamster-care-and-growth game with selectable hamster skins.
- Build the relationship area with an anniversary countdown to January 1, 2027, shared-heart interactions, editable “things in common,” a dated timeline, and a photo gallery. At zero, change the page’s celebratory theme and show the anniversary message.
- Use clearly replaceable sample copy, photo frames, captions, and voice-message placeholders where personal material has not been supplied. Do not invent personal memories or dates.

## Implementation approach
- Keep `/` as the entry point and add dedicated pages for the three areas and their subpages, using the existing TanStack Start routing conventions.
- Keep passcodes and locked page content out of browser-delivered code. Check passcodes on the server and persist unlocked state in an encrypted session; use project secrets for the passcodes and session key. Do not add a database for this static, private-gift experience.
- Keep each area’s palette and interaction styling in semantic design tokens. Use small, focused interactive pieces for the animated pets, locks, countdown, timeline/gallery, and hamster game.
- Add each content page’s own title and social metadata. Add focused tests for passcode decisions, the reveal date, and countdown completion.

## Technical details
- Use TanStack Start server functions and its server session support for gated access; no Lovable Cloud/database is needed. Generate and store the session encryption key as a project secret, and store the user-provided passcodes as server-only secrets.
- Evaluate the final-page release using Asia/Kolkata time, with the reveal moment at 2027-01-01 00:00. Keep the date/time calculation in a pure helper so it can be tested independently.
- Keep media placeholders local and easy to replace; do not require personal photos or audio to make the first version usable.
