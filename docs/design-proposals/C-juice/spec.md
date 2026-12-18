# Design C: "The fact sheet" (Juice design skill)

Source: `juice-design` skill (portfolio archetype, visual-style traits, locked marketing type ladder, lessons L01/L04/L06). Mock: `mock.html`, screenshots `desktop.png`, `desktop-full.png`, `phone.png`.

## Concept
A recruiter-first fact sheet. A big left-aligned statement answers "who is this" in three lines, a hairline fact table answers "what and when", and one dark anchor card with lime numbers carries the Fanatics proof. Everything else is quiet plates and hairline lists.

## Who and what
- Reader: recruiter from LinkedIn or the résumé, then an engineering manager.
- In 3 seconds: "Software engineer. Fanatics intern. Graduating May 2027." plus "Open to SWE internships and new grad roles". Actions: Open résumé (primary), Email me, LinkedIn. Résumé pill also lives in the header, and on phones in a pinned bottom bar.
- Next decision: open the résumé or send an email. Both are visible on every screen.

## Look
- Canvas `#F4F4F2`, surface `#FFFFFF`, ink `#111111`, secondary ink `#4A4A46`, muted `#66665F` (5.2:1 on canvas), hairline `#E2E2DD`.
- Anchor and contact bands: `#0B0B0B`, text `#FFFFFF`, secondary `#B9B9B2`, hairline `rgba(255,255,255,.14)`.
- One accent: lime `#D9EC63`. Only as numbers on the dark card, the "Latest" tag, the open-row toggle, the status dot, and one button on dark. Always with near-black text or on black. Never on the light canvas as text.
- Placeholder tiles for the two projects with no screenshots: sand `#E7DFD0` and stone `#D9D4C7`, labelled honestly.
- Fonts: Inter (300 to 600) for everything, IBM Plex Mono 12px caps for labels, dates, and fact keys. Both via Google Fonts for the mock; production self-hosts them (CSP and the existing Figtree pattern).
- Scale (6 sizes): 12 mono label, 14, 17 lede, 24, 52 section title, hero `clamp(40px, 6.6vw, 100px)` weight 400, tracking -0.05em, line-height .98. Stat numerals 64px/600/-0.04em, tabular.
- Radius system: 14px screenshots, 28px dark bands, 20px stat grid, pill for buttons, chips, toggle. Shadows: none, except the phone action bar.
- Surfaces: hairlines and whitespace, no cards on light. Screenshots keep a 1px hairline.

## Motion (every move explains something)
1. **Hero line rise**: three masked lines slide up 105% to 0, 1s, `cubic-bezier(.22,1,.36,1)`, 90ms stagger. Explains the three facts as separate beats. Reduced motion: lines already in place.
2. **Count-up**: the four Fanatics numbers count to final value over 1.1s when the card is 40% visible. Explains that they are measurements. Final value is in the markup, so no-JS and reduced motion show it directly.
3. **One scroll variable `--p`** (0 to 1 over the page) drives three things: Fanatics photo parallax (6%), the skills ticker drifting sideways, and the phone-screenshot strip sliding sideways. Single rAF loop. Reduced motion: `--p` not set, all static.
4. **Reveals**: sections rise 10px and fade over 750ms, only when `.js-motion` is set (JS on, motion allowed), so crawlers and screenshots never see blanks.
5. **Hover**: plate image scales 1.03 over 800ms, nav underline grows from the left, row titles underline.
6. **Experience rows** open with a plus that rotates into a minus and turns lime. Native `<details>`, keyboard works by default.
7. **Header** is transparent, then frosted with a hairline after 24px of scroll.
8. Existing View Transition morph of `img[data-shot]` into `.vt-shot` stays on project clicks.
- Motion budget: expressive in the opening and the proof, quiet everywhere else.

## Home sections (in order)
1. **Hero**: status line (open to SWE internships and new grad roles, SUNY Oswego, May 2027), three-line statement, lede about Fanatics, three actions, fact table (Now, Stack, Education, Based in).
2. **Fanatics plate**: full-bleed office photo with a caption row.
3. **Stack ticker**: large type drifting with scroll.
4. **Fanatics anchor card**: role, one-line summary, 3 highlights, stack chips, and the 4 numbers (36.5%, 37 ms, 3 features in 8 weeks, 86 of 86 tests).
5. **Selected work**: 12-column plates. MFP Coach full width, then two-up plates for Oswego Dining, Evenly, Transit Ledger (three phone shots), MINT, Centro, and text tiles for ATS Résumé Tailor and HigherEdJobs Review. Each has title, year, tagline, stack chips.
6. **Phone strip**: all ten phone screenshots, sliding with scroll, captions under each.
7. **Experience**: five roles as hairline rows, Fanatics open by default with a "Latest" tag, others open on click.
8. **Toolbox**: five skill groups as label plus chips.
9. **Smaller projects**: ten items, two columns, hairline rows.
10. **About**: one statement, then Education, Recognition, Leadership columns.
11. **Contact**: dark band, headline "Hiring for an internship or new grad role?", lime résumé button, email, LinkedIn, GitHub links, the existing form, giant wordmark footer.

## Other pages
- `/work`: the plate grid with all projects. `/work/:id`: hero shot (View Transition target), title row with year and links, summary, build points as hairline rows, then every screenshot (wide as plates, phones as a strip).
- `/experience`: the ledger rows, all open-able. `/about`, `/contact`: the home sections reused with the sticky header.
- `/blog`, `/resume`: same header and canvas, résumé viewer unchanged inside a hairline frame.
- Dark mode: swap canvas to `#0E0E0D`, ink `#ECECE8`, anchor band becomes `#171716` with the same lime.

## Phone (390px)
- Header: name left, Résumé pill right; nav links move to the footer and a pinned bottom bar (Résumé, Email, frosted pill, 44px targets).
- Hero stacks left-aligned, actions wrap, fact table keeps a 96px key column. Stats go 2x2. Plates single column. Experience rows show title and dates, summary hides until opened. Phone strip slides at 168px per shot.

## Keeps
- Routes, page structure, contact form (restyled for dark band), résumé viewer, blog, API, SEO, all screenshots, Fanatics photo, `portfolio.ts` as the content source. Graduation is shown as May 2027 per the owner; `portfolio.ts` still says December 2026 and needs the same edit at build time. Plain voice, no em dashes.

## Juice references used
- **Portfolio archetype** (`wiki/archetypes/portfolio.md`): neutral ground, hairlines, small UI type, photo-led plates, one inquiry path. Gave the overall structure.
- **contrasts/new-grad-portfolio**: three answers to a new-grad brief; cost of each (placeholders, thin info, concept without meaning). Pushed me to keep dense proof and avoid decorative concepts.
- **Studio Okabe, statement-led** (`designs/11756603757832194/source.html`): `--inset-x` clamp, `--ease-arch: cubic-bezier(.22,1,.36,1)`, header transparent to frosted blur(8px), statement-first opening.
- **visual-style.md traits 1 to 8 and marketing type ladder**: weight 400 display with -0.05em tracking, 12px mono caps labels, 96px+ section padding, one accent, radius family, tabular stat numerals, pill buttons 44px.
- **Phone/product recipes** (Activity Zones, Halcyon): dark anchor card with lime accent and one big numeral each, used for the Fanatics card and the stat grid.
- **principles/interaction-motion--slow-small-reveals, --gate-reveals-fail-open, --single-variable-parallax**: 10px travel, 750ms reveals, `.js-motion` gate, one `--p` variable.
- **lessons L01, L04, L06**: no `font: inherit` shorthand, contrast computed (muted `#66665F` on `#F4F4F2` about 5.2:1, near-black on lime about 15:1), reveals fail open and were captured after forcing them in.
