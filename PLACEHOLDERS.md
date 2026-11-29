# Things to confirm or replace

The site has no `[BRACKETS]`. Where we did not have real details, it uses realistic sample text or hides the item. Check each line below with the team, then tick it off.

All text lives in `index.html`. Search for the words in quotes to find them.

## Must check before sharing with sponsors

- [ ] **Package prices.** The sample prices are "RM 1,000", "RM 2,500" and "RM 5,000". Also update "Sponsorship packages from RM 1,000" in the hero.
- [ ] **What each package includes.** These are the lists under Bronze, Silver and Gold. Make sure the team can deliver every item.
- [ ] **Season goals.** The sample goals are "Qualify for the national finals. Cut drag below 0.30 N. Grow our partner programme."
- [ ] **Dates.** Instagram showed no year, so the dates assume 2026: "26–27 Aug 2026", "20 Aug 2026" and "26 Jul 2026".
- [ ] **Regional Finals result.** It currently says "Race debut of the SA-X". Add the placing, for example "3rd overall".
- [ ] **Reply promise.** The contact section says "we will reply within two school days". Change it or remove it.

## Turn on when ready

- [ ] **Contact form.** Make a free form at formspree.io. Then replace `YOUR_FORM_ID` in `index.html` with your ID. Until then, the form tells people to message the team on Instagram.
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
