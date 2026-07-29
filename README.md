# Guess the Number

A responsive, mobile-friendly number-guessing game built with plain HTML, CSS, and JavaScript — no frameworks, no build step, no dependencies.

**[Live demo](https://kamblisukesha.github.io/number-guessing-game/)** — replace this with your Netlify/GitHub Pages link once deployed.

## Features

- Three difficulty levels (Easy 1–50, Medium 1–100, Hard 1–500)
- Proximity hints ("Burning hot" → "Ice cold") on every wrong guess
- Best-attempt tracking per difficulty, saved in the browser (`localStorage`)
- Dark mode toggle with saved preference
- Sound effects generated in-browser via the Web Audio API (no audio files, near-zero extra bandwidth)
- Confetti celebration on a new best score
- Fully responsive — tested on mobile and desktop

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and content |
| `style.css` | All styling, including dark mode theme variables and animations |
| `script.js` | Game logic, sound, and effects |

## Running locally

No installation needed. Download all three files into the same folder and open `index.html` in any browser.

## Deployment

This project is a fully static site, so it works with any static host:

- **Netlify Drop** — drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop) for an instant link
- **GitHub Pages** — push these files to a repository, then enable Pages in the repo settings

## Tech notes

- Colors are defined as CSS custom properties (`--bg-grad-1`, `--card-bg`, etc.) at `:root` and overridden under `body.dark`, which is how the dark mode toggle works without duplicating any layout rules.
- Sounds are synthesized with `OscillatorNode` rather than loaded from audio files, keeping the whole game under ~15KB total.
- Best scores are stored per difficulty level as separate `localStorage` keys (`best_easy`, `best_medium`, `best_hard`).

## Possible next steps

- Add a hint "cost" system (using a hint costs an extra attempt)
- Replace `localStorage` best score with a simple backend leaderboard
- Convert to an installable PWA for "add to home screen" support
