# Silver Arrows: STEM Racing Team website

Live site: https://siddharthvinod12-bit.github.io/Silver-Arrows/

It is plain HTML, CSS and a little JavaScript, with no build step. GitHub Pages serves it from the `main` branch.

## Before you share it
Open **`PLACEHOLDERS.md`**. It lists every piece of sample text and every setting to confirm. Examples include prices, the contact form, email and the prospectus.

## Files
- `index.html`: all the text and sections.
- `privacy.html` and `terms.html`: the legal pages, linked from the footer. Update the "Last updated" date when you change them.
- `404.html`: the "Off track" page that GitHub Pages shows for any wrong address. It is self-contained on purpose (no links to other files).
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

## Connecting a custom domain (for example silverarrows.my)
1. Buy the domain from a registrar. For `.my` domains, use a MYNIC-accredited registrar.
2. In the registrar's DNS settings, add a `CNAME` record for `www` that points to `siddharthvinod12-bit.github.io`.
3. For the bare domain (no www), add four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
4. On GitHub, open the repo's Settings, then Pages. Under "Custom domain", type the domain (for example `www.silverarrows.my`), click Save, and wait for the DNS check to pass.
5. Tick "Enforce HTTPS". It can take up to a day to become available.
6. Update the full addresses in `index.html` (`og:url` and `og:image`) to the new domain.
