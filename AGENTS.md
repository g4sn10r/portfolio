# Portfolio — Guidelines for Codex

## Owner & Positioning
- Name: Mikołaj Gasiński
- Headline: Visual Design, 3D & Creative Direction
- Subline: Art Direction · Identity · 3D / Blender · Editing & VFX
- About copy (English, concise): Visual designer working across 3D, video editing, concert posters, and visual direction for clothing brands. Focused on sharp execution from concept to final release—covering album artwork, physical editions, merch, and motion visuals.
- Contact email: mikolajgasinski7@gmail.com
- Goal: Clean, Apple-inspired dark-mode portfolio built for job applications (recruiter & art director ready). Hosted on GitHub Pages.

## Language & Tone
- Website language: English.
- Copy: concise, factual, zero fluff or generic AI marketing phrases.

## Tech Stack
- Pure HTML5, modern CSS (Grid, Flexbox, custom properties), vanilla ES6 JavaScript.
- Zero build step, zero frameworks, no unnecessary dependencies.
- Data-driven projects rendered from `data/projects.js` so new projects can be added quickly into the 3 main categories.

## Visual Direction (Apple Pro dark mode)
- Background: `#000000` / `#0B0B0D` primary, `#161618` cards/surfaces, `#F5F5F7` primary text, `#86868B` secondary text, `#2C2C2E` hairline borders.
- Typography: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif` with tight display tracking.
- Generous whitespace, sharp alignment, subtle transitions (`180ms-250ms ease`). Zero clutter.

## Structure & Features
- Sticky minimal header: Name (`Mikołaj Gasiński`), nav (`Work`, `About`, `Contact`).
- Hero section: Headline, subline, 1-sentence positioning statement, primary CTA (`View Work`).
- Filter pills: `All`, `Covers & Posters`, `Merch & Physical`, `3D & Stills`.
- Responsive project grid with fixed `aspect-ratio` containers (zero CLS).
- Accessible Case Study modal/lightbox: full preview, metadata (Client, Year, Role, Tools), concise description, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`).
- Native `loading="lazy"` and `decoding="async"` on all gallery images.
- Compact About section (using the About copy above + short Tools/Disciplines list) and Contact footer with a copy-to-clipboard button for `mikolajgasinski7@gmail.com`.
## Visual Direction Override (Variant B — Apple Exhibition + Archive Modal)
- Shift from harsh brutalist #000 index to a clean Apple-inspired exhibition layout (prefer light `#FFFFFF` / `#F5F5F7` cards, or refined dark graphite `#0B0B0D` / `#161618` only if keeping dark mode—default to light Apple exhibition unless stated otherwise).
- Generous vertical spacing, soft rounded corners (16px–24px), subtle borders, calm typography with clean tracking.
- Keep the archive/studio richness inside the Case Study modal: view switcher tabs (e.g., Cover, Back, Packaging, Stills), credits, year, role, tools, and keyboard navigation.
- Zero generated images or base64 assets; minimal CSS-only frame blocks ready for files in `assets/`.
