# Things to confirm or replace

The site has no `[BRACKETS]`. Where we did not have real details, it uses realistic sample text or hides the item. Check each line below with the team, then tick it off.

All text lives in `index.html`. Search for the words in quotes to find them.

## Must check before sharing with sponsors

- [ ] **Package prices.** The sample prices are "RM 1,000", "RM 2,500" and "RM 5,000". Also update "Sponsorship packages from RM 1,000" in the hero.
- [ ] **What each package includes.** These are the lists under Bronze, Silver and Gold. Make sure the team can deliver every item.
- [ ] **Season goals.** The sample goals are "Qualify for the national finals. Cut drag below 0.30 N. Grow our partner programme."
- [ ] **Dates.** Instagram showed no year, so the dates assume 2026: "26–27 Aug 2026", "20 Aug 2026" and "26 Jul 2026".
- [ ] **Regional Finals venue and size.** The site says "Monash University Malaysia. 240 students from 40 schools across Kuala Lumpur, Selangor and Putrajaya." This comes from Monash University Malaysia's news article about the event (monash.edu.my, Aug 2026). Confirm it with the team.
- [ ] **"Recommended" label** on the Silver package. It is a suggestion, not a sales claim. Remove it if the team prefers.
- [ ] **Regional Finals result.** It currently says "Race debut of the SA-X". Add the placing, for example "3rd overall".
- [ ] **Reply promise.** The contact section says "we will reply within two school days". Change it or remove it.
- [ ] **"What happens next" steps** (Contact section). Check the team really works this way: message, reply with details, agree the package in writing, logo on the car and photos sent.
- [ ] **"Parts or services instead of money"** option in the form's Package list. Remove it if the team only takes money.

## New: FAQ and legal pages
- [ ] **FAQ answers** (Sponsors section, "Questions sponsors ask"). Check each answer is true for the team. In particular, check "We send you photos once your logo is on the car" and "we will suggest a fair package" for services or parts.
- [ ] **Privacy policy** (`privacy.html`) and **Terms** (`terms.html`). These are written in plain English to match what the site really does: no cookies, no analytics, the form goes through Formspree, and GitHub hosts the site. Ask a teacher, a parent or the school to read both before launch. If you add analytics or anything else that collects data, update the privacy policy first.
- [ ] **"Last updated" dates** on both legal pages. Change the date whenever you edit them.
- [ ] **Students' privacy promise.** The privacy page says the site never shows students' full names or photos without their permission and their parents'. Keep to this when you add team names.

## Turn on when ready

- [ ] **Contact form.** The form already has a hidden spam trap (`_gotcha`), which Formspree uses automatically.
- [x] **Contact form setup.** Done: Formspree form `mrpqvndo`. In Formspree, check the email that receives messages and turn on reCAPTCHA if spam appears.
- [ ] **Email.** In the Contact section, find the comment that starts "Add the team email". Remove the comment marks and put in the real address.
- [ ] **WhatsApp.** Find the comment that starts "Add WhatsApp". Remove the comment marks and put in the number.
- [ ] **Sponsorship prospectus.** Upload the PDF as `docs/silver-arrows-sponsorship.pdf`. Then find `class="prospectus" hidden` and delete the word `hidden`.

## Team

- [ ] **Names.** Team cards show roles only: Team Manager, Design Engineer, Manufacturing Engineer, Graphic Designer and Marketing Manager. Add each person's name inside the `<h3>`, or under it.
- [ ] **Role descriptions.** Each one-line description is sample text. Ask each member to check theirs.
- [ ] **Team photo (optional).** A real photo of the five members would build trust with sponsors.

## Images and logos

- [ ] **Car renders.** The renders are 1138 px wide. Larger exports (2000 px or more) from the CAD software will look sharper on big screens. Keep the same file names in `images/`.
- [ ] **Team logo.** The logo files were traced from Instagram screenshots: `images/mark-white.svg`, `images/wordmark-white.svg` and `images/wordline-white.svg`. If the designer has the original vector files, swap them in.
- [ ] **Sponsor logos.** These were cropped from Instagram posts and are in `images/sponsors/`. Ask each sponsor for their official logo (white version, PNG or SVG) and replace the files.
- [ ] **Race number.** The 3/4 renders show number 7 and the top view shows number 1. The site says "07". Confirm the race number.
- [ ] **Partner descriptions.** "Content and coverage" for Tempest Racing is sample text.

## Not shown on purpose

- **Reach numbers** (followers, views, event visitors). Made-up numbers would mislead sponsors. Add real numbers when you have them, and ask Claude to add a small stats row.

## Before launch (your own launch rules)
- [ ] **Custom domain.** Buy one, connect it, and turn on HTTPS. The steps are in `README.md`.
- [ ] **Favicon.** Done (`images/favicon.svg` and `images/apple-touch-icon.png`).
- [ ] **No "made with AI" tag.** Done; there isn't one on any page.
- [ ] **Privacy and terms pages.** Done, but get them checked (see above).
- [ ] **Custom 404 page.** Done (`404.html`).
- [ ] **Test on a real iPhone and a real Android phone** after it goes live.
