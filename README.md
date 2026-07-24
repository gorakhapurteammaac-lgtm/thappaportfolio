# Mahmood Fazile — UI/UX Designer Portfolio

A pixel-close, fully responsive recreation of the Figma portfolio design, built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Files
- `index.html` — page markup (Home, Services, About, Portfolio, Contact, Footer)
- `style.css` — dark theme styling, orange accent (#ff7a1a), responsive breakpoints
- `script.js` — animations, mobile menu, scroll reveal, animated counters/skill rings, portfolio filter, contact form
- `assets/Mahmood_Fazile_CV.pdf` — placeholder CV (swap with the real file, keep the same name, or update the `href` in `index.html`)

## How to use
1. Unzip the folder.
2. Open `index.html` directly in any browser — everything works offline except:
   - Google Fonts (Poppins/Inter) load from the web.
   - Portfolio/profile images are placeholders loaded from `picsum.photos`. Replace the `src` in `index.html` with your own image paths (e.g. `assets/photo.jpg`) any time.
3. To edit text/colors: all copy lives in `index.html`, all colors are CSS variables at the top of `style.css` (`:root`).

## Notes
- Icons (Instagram, LinkedIn, Behance, Figma, Adobe apps, etc.) are hand-drawn inline SVGs in `script.js` — no icon-font dependency.
- The contact form is front-end only (shows a success message on submit). Hook it up to a backend or a service like Formspree to actually receive messages.
- Fully responsive: desktop, tablet, and mobile (hamburger menu below 900px).
