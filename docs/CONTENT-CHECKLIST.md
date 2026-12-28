# Pre-launch content checklist

Every item below is a placeholder or an unconfirmed value in the current build. Search the code for `TODO` to find each one.

## From the v2 review (Dec 2026)

- [x] Hero: "Advance yourself. Advance health." with the headline "The leading networked community for Life Sciences and Tech, powering the future of health."
- [x] Stats: 35,000+ professionals reached · 250+ members · 50+ events · 3,000+ connections (Community: 200+ active members). "15+ organizations" claim removed.
- [x] Hubs: "Three hubs and growing" + "more coming online soon"; Rhein-Main renamed **Rhein-Main-Neckar**; new hub descriptions.
- [x] 1:1 speed networking called out as the flagship; "small", "short", "cheaper" and event hours removed.
- [x] Careers: companies email the team (info@); two-audience comparison; insider insights.
- [x] Partners: decision-maker and audience-number claims removed; "Who you'll reach" donuts with new figures; regional deck links (Google Drive); hub images on region cards.
- [x] Contact simplified; Contact in main navigation; newsletter band in the footer.
- [x] About merged down to mission & vision, short story, founders and a 2027 roster (Belma included).
- [ ] **Sponsorship decks:** make sure each Google Drive file is shared as "Anyone with the link can view".
- [ ] **Audience mix:** Nicholas to confirm figures against the newest sponsorship deck.
- [ ] **2027 roster:** real names, roles, hubs, headshots (Sasha) and LinkedIn links; Belma's full name and role.
- [ ] **Testimonials:** Nicholas drafting (Visium, Codin's, Merck and others) for sign-off; plus a platform-focused quote for the Community page.
- [ ] **Circle:** Nicholas to send new screenshots and Circle copy for the Community page.
- [ ] **Imprint & Privacy Policy:** waiting for review of the Google Doc before adding.
- [ ] **Grainy logos hidden:** Longevity Global, Efor, Plamper Consulting, Berlin Business Office USA — re-enable in `shared.js` with better files.
- [ ] **Mailchimp:** landing page, welcome message and flow to be made global (done in Mailchimp, not on this site).
- [ ] **"Why we exist" copy:** revisit (possible upskilling angle).

## From the v1 review (action items)

- [x] **Hero photo:** active speed-networking shot from the Nov 2026 album. Event photos across all pages now come from that album (`public/images/photos/events/`, originals in `source-material/event-photos-nov-2026/`).
- [ ] **Second photo album** (photos.app.goo.gl/Cqt3VfLNyY2Eck8t5) returns *404 Not Found*. Re-share it publicly to use more photos.
- [x] **Logo wall:** approved. 18 logos with Roche, Novartis and NVIDIA added (from Wikimedia Commons). idalab, Galagos, Capgemini, Glycothera and CheckImmune removed to stay at 18. Swap any in `networkOrganizations` in `shared.js`.
- [ ] **Testimonials:** collect new ones and get written permission. The current four from the 2026 deck are placeholders.
- [ ] **Roundtable topics:** confirm the draft list of 12 (`roundtableTopics` in `shared.js`).
- [x] **Roundtable hosts:** NVIDIA, Nebius, Visium, Bayer, CDD Vault, Co.Lab. The last two are from the Life Sciences Startups event slide; confirm.
- [ ] **Highlight reels:** add YouTube/Vimeo URLs (`links.highlightVideos` in `site.js`).
- [x] **Careers buttons:** Find talent → Circle Dealmakers, Get matched → Circle Offering
- [ ] **External review:** one or two paid website experts review v2 before the final draft.

## Open questions from the review

- [ ] Should "sponsors" be renamed on the Partners page? (Currently "Partners & sponsors".)
- [ ] Careers CTA: Circle or a sign-up form? (Wired to `links.talentForm`, a one-line change.)
- [ ] The Home hero eyebrow now reads "Home", as discussed. Confirm you want this, or remove it.

## Numbers

- [ ] **5,000+ unique followers** and **3,000+ connections made**: confirm, ideally with current Circle/LinkedIn data.
- [ ] Audience composition donuts (Partners) use 2026 deck figures: update with Circle data.
- [ ] Dennis K. title: the deck says "Consultant, Temedica", an older brief says "Angel Investor and Consultant".

## Links (`site/src/content/site.js`)

- [ ] **Final domain:** `site.url`
- [x] **Circle (global):** `https://bit.ly/lstn-circle`
- [x] **LinkedIn pages:** Germany and Switzerland company pages (footer, Contact, Community)
- [x] **Newsletter:** Mailchimp Berlin newsletter (footer, Contact, Community)
- [ ] **Regional sponsorship decks:** cards show "Deck coming soon" until PDFs are added

## Images & media

- [x] Event photos: 18 selected from the Nov 2026 album. Confirm everyone pictured is OK with website use.
- [ ] Nicholas C. Fiorenza portrait (needs to change)
- [ ] Founder LinkedIn URLs; volunteer & ambassador profiles (4 placeholders on About)
- [ ] Frankfurt Rhein-Main and Basel–Zürich: on-brand skyline illustrations for now (sources in `source-material/city-illustrations/`). Swap for real photos when available.
- [x] Circle screenshot (Community page): real 'Introduce Yourself' view, cropped, with the viewer's own avatar blurred. Swap it via `community.platform.screenshot` in `pages.js`.
- [ ] Original LSTN logo files, to compare with the vector trace in use

## Brand

- [ ] Web-font licences for **Nourd** and **Computer Says No**. Headings already use semi-bold (600) with −25 tracking. The substitute font (Outfit) looks a little heavier than Nourd SemiBold; swapping in Nourd will fix that.

## Legal (required before launch, Germany)

- [ ] **Imprint (Impressum)**: `site/src/pages/Legal.jsx`
- [ ] **Privacy Policy**: template provided
- [ ] No cookies or analytics are used. If that changes, add a consent tool.
- [x] Approval to display organization and sponsor logos

## Contact form

- [ ] Set `to_email`, `from_email`, `allowed_origins` in `public/api/config.php`
- [ ] Send a test submission after upload

## Volunteers & Ambassadors photos
- Headshots still needed for Belma Alispahić and all volunteers/ambassadors (initials shown for now).
- Save each as a square image in site/public/images/people/<first-last>.webp and set `image` in site/src/content/shared.js.
- Confirm spelling: "Dennis Kwiatkowski" (list said Kwatkowski; LinkedIn URL says kwiatkowski).
