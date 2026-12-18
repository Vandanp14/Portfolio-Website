# Design B: "The pinned résumé" (skill-router direction)

Graduation is May 2027 everywhere in this design (owner correction; portfolio.ts still says December 2026 and needs updating at build time).

## Concept
The page works like a résumé that scrolls: big plain facts first, then the Fanatics internship told as a pinned chapter where one huge number at a time changes as the text steps past, then the projects as a pinned screenshot stage that follows the list. Colour and type are loud, copy stays quiet.

## Who and what
- Reader: recruiters first (from LinkedIn or the résumé), engineering managers second.
- In 3 seconds: name, "Software engineer, graduating May 2027", Fanatics intern, looking for internships and new grad roles. Three facts under the hero (Now, School, Stack). Actions: Open résumé (primary), Email, LinkedIn, GitHub. The nav carries Open résumé at all times.
- Job of the page: understand the background fast (hero + fact row), believe it (Fanatics numbers beside the real office photo), browse proof (screens), then leave via résumé or email.

## Look
- Ground `#EEF1F6`, ink `#0B1F3A` (navy, not black), secondary ink `#52607A`, hairline `#CDD5E3`, tint `#DCE4FF`.
- Signal: cobalt `#2F4FFF` for the primary button, scroll rail, decision rules in projects, Contact band and "no screenshot" cards. Fanatics chapter inverts to deep navy `#0B1F3A` with text `#EAF0FF` / `#9FB0D6`. White bands for Experience and About.
- Fonts: **Bricolage Grotesque** (variable opsz/wdth/wght) display, **Instrument Sans** 400/500/600 body.
- Scale: h1 `clamp(4.2rem, 11.5vw, 10.5rem)` weight 800, leading .95, tracking -0.025em. h2 `clamp(2.6rem, 6vw, 5.2rem)` 700. Role/project titles 1.7 to 3.6rem. Body 17px/1.55, lede 1.25 to 1.6rem. Big stat `clamp(5rem, 13vw, 11rem)` tabular figures.
- Structure: hairlines, one sticky column per chapter, big type. No cards, eyebrows, numbering, mono labels or icons.
- Screenshots: contained, 1px hairline, 6px radius, never tilted or in device frames.

## Motion
1. **Load (once)**: name rises out of a mask line by line while the font width axis opens 75 to 100 and weight 500 to 800 over 1.3s; lede, actions, photo, fact row fade in. Explains: the type is the identity. Reduced motion: final state at once.
2. **Fanatics stat swap (scroll)**: left panel pinned with photo and one big number; as each step crosses mid-viewport it goes to full opacity and the number swaps (36.5%, 37 ms, 3, 86/86). Explains: one claim, one number. Reduced motion: no fades, number still swaps.
3. **Project stage (scroll)**: sticky screen follows the project title at mid-viewport; new screenshot wipes in left to right with `clip-path` (700ms, `cubic-bezier(.23,1,.32,1)`). Thumbnails switch shots on click. Projects without screenshots (ATS Résumé Tailor, HigherEdJobs Review) show one real number as a typographic card. Reduced motion: instant swap.
4. **Scroll rail**: 3px cobalt progress line; nav gets a frosted bar after 40px.
5. **Phone strip**: native scroll-snap, no JS motion.
6. Page swaps keep the 150ms fade and the View Transition morph of `img[data-shot]`.
- No scroll hijack, custom cursor, parallax or per-section entrance fades. Budget: one load moment, two scroll-linked chapters.

## Home sections
1. Hero: name, lede, 4 actions, Fanatics photo, fact row.
2. Fanatics chapter (deep navy, pinned): four steps with big numbers.
3. Projects stage: 8 featured projects, decision paragraph, stack, live link.
4. On a phone: scroll-snap strip of 13 phone shots.
5. Experience: 5 roles on white, sticky dates.
6. Skills: five groups.
7. Smaller projects: 10, two columns.
8. About: education, courses, recognition, leadership.
9. Contact: cobalt band, existing form, email, LinkedIn, GitHub, résumé.
10. Footer.

## Other pages
- `/work`: the projects stage plus smaller projects. `/work/:id`: poster title, hero shot (View Transition target), decisions as paragraphs, all screenshots at real size.
- `/experience`, `/about`, `/contact`: the matching home blocks. `/blog`, `/resume`: restyled with the tokens; résumé viewer unchanged inside a navy toolbar.
- Inner nav: name, links, Open résumé, theme toggle. Dark theme: ground `#0B1F3A`, ink `#EAF0FF`, cobalt lightened to `#7B93FF`.

## Phone layout
- Nav: name and Open résumé (existing full-screen menu stays). Name stacks at about 19vw, actions wrap, photo 16:10 under them, fact row stacks.
- Fanatics: the number pins as a navy bar at the top while steps scroll under it; photo dropped there.
- Projects: no stage; each project has an inline scroll-snap row of its screenshots. Dates sit above role titles. Skills 2 columns.

## Kept
Routes, page structure, contact form, résumé viewer, blog, API and SEO, all screenshots and the Fanatics photo, content from `src/content/portfolio.ts`, plain first-person voice, no em dashes.

## Skills used (via Skill Router)
`route` returned the `ui frontend` and `motion` workflows; `find` surfaced scroll-experiences.
- **skill-router**: selected the rest; design-taste-frontend, juice-design and vandan-ui-system excluded as instructed.
- **creative-web-planning**: visitor-job framing (understand, then decide) and simplest-baseline check. Result: scrollytelling over 3D or canvas, because the job is reading evidence.
- **frontend-design**: "design from evidence", one decision and consequence per project, and its AI-tell list. Result: no cream and terracotta, no black plus acid accent, no eyebrows, numbering or mono labels. Navy, cobalt and variable-width display type instead.
- **scroll-experiences**: sticky graphic plus stepped text, IntersectionObserver state, `clip-path` wipe, hard bans (no scroll-jacking, content readable without effect, reduced-motion path). Decision table picked sticky + IO, no GSAP.
- **animate**: frequency gate, easing `cubic-bezier(.23,1,.32,1)`, 700ms cap, press feedback `scale(.97)`.
- **interface-principles**: Open résumé always visible, specific button labels, no scroll fade-ins, nothing essential on hover.
