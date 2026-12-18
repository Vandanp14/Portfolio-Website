# Design A — "The résumé, unfolded" (taste skill, specimen direction)

Source: `design-taste-frontend` → `style.mjs portfolio … --from mosaic,field,specimen,script,afterimage --start --type --story` drew **specimen**: "Enlarge the first useful specimen. Unfold a result. Show it again at actual size. Show a decision and its effect. Let visitors try the change." Type: **Public Sans** (630 title, 500 menu).

## Who and what
- Reader: recruiters first (arriving from LinkedIn or the résumé PDF), engineering managers second.
- In 3 seconds: name, "software engineer", Fanatics SWE intern, graduating May 2027, open to SWE internships + new grad roles. Next step: **Open résumé** (primary), **Email** (secondary).
- Idea: the recruiter already read the résumé. The site repeats the résumé's own lines, and each line unfolds into its proof (screenshots, numbers, the engineering decision). Recognition first, depth on demand.

## Look
- Ground: cool paper white `#F6F7F5`, ink `#14161A`, secondary ink `#5B6068`, hairline `#DADDD8`. Dark mode: `#0E1012` / `#ECEDEA`.
- One signal: **highlighter yellow** `#F2E35A` (dark: `#6B6320` under light text). Used only as a marker sweep behind key résumé facts (numbers, role, dates) — the recruiter's own gesture. Never as fill for buttons or cards.
- Type: Public Sans throughout. Title 630 weight, tight but native spacing, `clamp(3.5rem, 9vw, 8.5rem)`. Body 17–18px, 1.55 leading. Numbers in tabular figures, set large as specimens (e.g. "36.5%" at 6rem).
- No cards, no badges, no eyebrows, no mono uppercase labels, no 01/02. Structure from type scale, whitespace and hairlines between résumé lines only.
- Screenshots shown with real edges (1px hairline, 6px radius), never tilted or in fake device frames. Phones shown at actual pixel size side by side.

## Motion (expressive, but every move explains something)
- **Marker sweep**: key phrases get a yellow underlay that draws left→right when they enter view (scroll-driven `animation-timeline: view()` with IntersectionObserver fallback). Once drawn, stays.
- **Unfold**: clicking a résumé line expands it in place (grid-template-rows 0fr→1fr, 380ms, spring-ish ease) and the line's thumbnail grows into the full screenshot via View Transitions (shared `view-transition-name`). Reversible, keyboard (Enter/Space, Esc to fold), focus stays on the line.
- **Actual size**: one scroll-linked moment per page — the Oswego Dining screenshot scales from 40% to 100% width as it crosses the viewport, then holds pinned for a beat with its caption.
- **Index hover**: in the work index, the hovered row's screenshot follows the cursor with a lag (spring), cross-fading between projects.
- Page swaps keep the existing 150ms fade + View Transition morph for `img[data-shot]`.
- `prefers-reduced-motion`: marker is drawn already, unfold is instant, no cursor follower, actual-size shows final state.

## Home — sections (11)
1. **Opening (specimen)**: nav links balanced either side of the centered name "Vandan Patel". Title line under it at poster size: "Software engineer. Graduating May 2027." One short line: "I interned at Fanatics this summer and I'm looking for SWE internships and new grad roles." Actions: Open résumé (`.ts-button`), Email me, LinkedIn. Below the fold line: the three résumé lines that matter most, each with a small thumbnail at the right edge — "Fanatics · Software Engineering Intern · Jun–Aug 2026", "MFP Coach", "Oswego Dining". Each unfolds.
2. **Fanatics, at actual size**: office photo left, right column of 4 large numeric specimens with marker sweeps: 36.5% card data recovered · 37 ms slowest query on 82,000+ records · 3 features shipped in 8 weeks · 86/86 tool tests passing. Stack line below.
3. **Selected work, by name**: an index of the 7 featured projects as large type rows (title, one-line tagline, year, stack). Hover/focus shows the cursor-following screenshot. This is the "browse by name" path.
4. **MFP Coach — wide crop**: full-bleed desktop screenshot, caption + 2 build bullets beside it.
5. **Oswego Dining — actual size moment** (change of distance on project two): scroll-scaled screenshot, then 3 phone/wide crops in a row with captions.
6. **Try the decision (interactive)**: "How Evenly splits a bill" — enter an amount and 3 to 5 people; shows largest-remainder split in integer cents, and that the shares add back to the total. Real logic from the project description, labeled as a demo.
7. **Phones at actual size**: horizontal scroll-snap strip of Transit Ledger + Centro + Evenly phone shots, native scroll, captions under each.
8. **Experience**: all 5 roles as résumé lines (company, title, dates, one-line summary). Each unfolds to highlights. Fanatics line links back up.
9. **Toolbox**: skill groups as text; selecting a skill highlights (marker) the projects and roles that used it.
10. **Smaller projects**: dense 2-column list of the 10 small projects.
11. **About + education**: SUNY Oswego B.S. CS, May 2027, courses, RA + awards in plain first-person.
12. **Contact**: the existing form + email + LinkedIn + GitHub, résumé button repeated. Last heading gets room.

## Other pages
- `/work`, `/experience`, `/about`, `/contact`: same résumé-line system; `/work/:id` opens with the specimen title, the hero shot (View Transition target), then build decisions as numbered-free paragraphs with marked facts, then all screenshots at actual size.
- Nav on inner pages: name left, links right, theme toggle. Home uses the centered specimen nav.

## Phones
- Name and title stack left-aligned; actions full width; résumé lines become full-width rows, thumbnails move under the text when unfolded. Index hover becomes inline thumbnails. Fanatics numbers stack 2×2.

## Keeps
- Routes, page structure, contact form, résumé viewer, blog, all API/SEO. All screenshots + Fanatics photo shown. Content from `src/content/portfolio.ts` (sync newer facts from `~/Desktop/Job_Application_Pipeline/master.json`). Plain student voice, no em dashes.
