# Silver Arrows: project memory

Claude reads this file at the start of every session. Keep it short and up to date.
When something changes (a decision, a status, a filled-in placeholder), update this file in the same commit.

## What this is
- Website for **Silver Arrows**, a student STEM Racing team (formerly called F1 in Schools).
- Live site: https://siddharthvinod12-bit.github.io/Silver-Arrows/ (GitHub Pages, `main` branch, `/ (root)`).
- Sponsorship prices are in AED.

## Hard rules
- Never use "F1", "Formula 1" or "Formula One" in the site name, URL, title or handles. Competition rules ban it.
- Never use the official STEM Racing logo.
- Keep all text short and plain.
- Mark every placeholder with `[BRACKETS]` so the team can find them. Search `index.html` for `[`.

## Tech
- Plain HTML, CSS and a little JS. No build step, no frameworks, no web fonts, no heavy libraries.
- Mobile first. Must look good on phones and iPads. Test at 390px, 820px and 1440px, with no sideways scroll.
- Files:
  - `index.html`: all 8 sections (hero, about, team, car, results, sponsors, reach, contact).
  - `css/style.css`: all colours are OKLCH variables in the `:root` block at the top.
  - `js/main.js`: mobile menu, gallery carousel, lightbox, scroll reveal, contact form.
  - `images/`: SVG placeholders.
  - `docs/`: put the sponsorship prospectus PDF here.
- There is no `.nojekyll` file, on purpose, so Pages leaves the hidden `.claude/` folder off the public site.
- The contact form posts to Formspree. It needs `[FORMSPREE FORM ID]` filled in.

## Design decisions
- Apple-style look: light and dark sections alternate edge to edge, under a frosted-glass nav.
  Body text is 17px, headlines are weight 600, and buttons are pills.
- The reference is `.claude/design/apple.DESIGN.md` (on the skills branch, PR #2).
- Colours are black and white with copper, and the hero name has a metallic finish.
- The user-selectable colour themes were removed at the user's request. Do not add them back.
- Motion follows the ux-motion rules (skills branch):
  - Durations: 120ms press, about 220ms UI, closing faster than opening.
  - Ease-out for things entering, ease-in for things leaving.
  - Respect `prefers-reduced-motion`.
- Every text colour pair must pass WCAG AA (4.5:1).
- Council verdict (Nov 2026): keep Apple style and tighten toward a Swiss grid. Effects added:
  - a faint CSS blueprint grid on the dark sections
  - a copper measurement line under the hero car
  - word-by-word reveal on section headlines
  - a fade-out "Silver Arrows" footer
  - a sponsor logo marquee that turns on by itself at 4 or more real logos, with a pause button
- Rejected on purpose (bug or professionalism risk): sounds, custom or spotlight cursor, text scramble,
  blur-in text, page transitions, parallax and stacking scroll cards. Do not add them back without asking.
- `images/og.jpg` is the WhatsApp/LinkedIn link preview (1200x630). Regenerate it if the hero changes.

## Status (update this)
- PR #1 (website) is merged into `main`.
- PR #2 (Claude skills and Apple design reference, `claude/add-claude-skills`) is open.
- GitHub Pages was switched on, but the site returned 404 and no build had run yet.
  If it is still 404, check that Settings → Actions → General allows actions.
- Most placeholders are still unfilled. The list is in the PR #1 description.

## Working style (saves credits)
- The user wants short, plain answers and low credit use.
- Do not run deep-research, the council or other subagents unless the user asks for them.
- One task per chat. Read only the part of a file you need.
