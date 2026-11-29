# Silver Arrows: STEM Racing Team website

Live site: https://siddharthvinod12-bit.github.io/Silver-Arrows/

It is plain HTML, CSS and a little JavaScript, with no build step. GitHub Pages serves it from the `main` branch.

## Before you share it
Open **`PLACEHOLDERS.md`**. It lists every piece of sample text and every setting to confirm. Examples include prices, the contact form, email and the prospectus.

## Files
- `index.html`: all the text and sections.
- `css/style.css`: the design. The colours are at the top, in `:root`.
- `js/main.js`: the mobile menu, scroll fade-ins, photo viewer and contact form.
- `fonts/archivo-var.woff2`: the Archivo font, self-hosted under the SIL Open Font License (`fonts/OFL.txt`).
- `images/`: the car renders, the team logo and the share image.
  - Each photo has a `.webp` and a `.jpg` or `.png` copy, so old iPads work too.
- `images/sponsors/`: the partner logos.
- `docs/`: put the sponsorship prospectus PDF here.

## Brand rules used on the site
- Black, white and silver only. Sharp corners, no rounded buttons.
- Headlines use Archivo Expanded in bold uppercase. Numbers use Archivo Condensed.
- The team's own motifs: the split arrowhead, a giant faint arrowhead behind the hero, and the diagonal black-and-white hazard stripes.
- Never use "F1", "Formula 1" or "Formula One" in the site name, URL, title or handles.
- Never use the official STEM Racing logo as site branding.

## Changing images
Keep the same file names and roughly the same shape, and the layout stays the same. To make a `.webp` copy, use https://squoosh.app.

## Testing checklist (before every change goes live)
1. Check phone width (about 390 px), iPad (about 820 px) and desktop.
2. Make sure nothing scrolls sideways.
3. Make sure the menu opens and closes, and the photo viewer opens and closes.
4. Submit the contact form empty: you should see an error message.
5. Turn on "Reduce motion" in your phone settings: everything should still show.
