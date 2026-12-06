# Suhas K & Rithika Borana — The Royal Wedding Invitation

A bespoke luxury digital wedding invitation celebrating the union of **Suhas K** (Maharashtrian heritage) and **Rithika Borana** (Rajasthani heritage) on **Sunday, 24 January 2027** at **Serenity Grove, Mysore**.

---

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (Warm Ivory, Champagne, Antique Gold metallic foil, Muted Rose, Dusty Blush, Deep Burgundy & Subtle Sage palette)
- **GSAP + ScrollTrigger** (automatic dimensional parchment opening, staggered invitation reveal, SVG draw transitions, and `prefers-reduced-motion` support)
- **HTML5 Canvas** (responsive rose-petal shower during the parchment opening)
- **Universal ICS calendar event** (`ADD TO MY CALENDAR`; guests review or import the event in their calendar app)
- **Google Apps Script + Google Sheets** RSVP backend

---

## Centralized Configuration

All couple details, story copy, event timings, media paths, and integration endpoints live in:

- [`src/config/wedding.ts`](src/config/wedding.ts)

### Family Supplied Photography

The website does not use stock couple photos. To replace the labeled story-photo placeholder when a family photo is ready:

1. Place the original photo inside `public/images/couple/`.
2. Update the story image component to use that supplied file.

### Adding Licensed Background Music

Background music is disabled by default until a licensed instrumental track is provided:

1. Place your audio file at `public/audio/wedding-prelude.mp3`.
2. Update `MUSIC_ASSET_PATH` in `src/config/wedding.ts`:
   ```ts
   export const MUSIC_ASSET_PATH = '/audio/wedding-prelude.mp3';
   ```
   Playback starts only after a guest clicks **Play Music**, fades in/out smoothly, and persists while scrolling.

---

## Calendar Event (`ADD TO MY CALENDAR`)

The button creates a standards-compliant ICS event. Compatible devices can share it with an installed calendar app; otherwise, the site downloads `Suhas-Rithika-Wedding.ics` for the guest to open or import. Guests may need to confirm the event in their calendar app.

---

## Google Sheets RSVP

The RSVP form posts `name`, `attendance`, `guests`, `message`, an empty `website` honeypot, and an idempotency `key` to the deployed Apps Script endpoint configured in `src/config/wedding.ts`. A success confirmation appears only when the endpoint returns `{ "ok": true }`; `{ "ok": true, "duplicate": true }` is treated as already received.

---

## Local Development, Tests & Build

```bash
npm install
npm test        # Runs Vitest suite (IST countdown and RSVP validation & submission)
npm run build   # Type-checks with tsc -b and builds production bundle into dist/
npm run dev     # Starts local Vite development server
```
