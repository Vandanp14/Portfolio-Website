# Portfolio Rebuild (Design D) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the portfolio's look and layout with Design D ("The résumé, unfolded", fact-sheet opening) while keeping routes, page structure, the contact form, the résumé viewer, the blog and all server code.

**Architecture:** A new token set and Public Sans in `src/index.css`. A small set of shared primitives: `Marker`, `UnfoldLine` and the pill buttons. The home page is split into one file per section under `src/components/home/`. Pure logic (bill split, tool usage) lives in `src/lib/` with Vitest tests. Motion uses CSS plus IntersectionObserver and has no new runtime dependencies.

**Tech Stack:** Vite 5, React 18, TypeScript, Tailwind 3 (tokens via CSS variables), vite-imagetools `<Picture>`, Vitest (new dev dependency, used only for `src/lib`).

**Spec:** `docs/design-proposals/D-final/spec.md`. Reference mocks: `docs/design-proposals/A-taste/mock.html` (marker, unfold, Evenly demo, tool picker) and `docs/design-proposals/C-juice/mock.html` (opening, plates, phone bar, contact band). Read both mocks for each task. Port their behaviour, and do not copy their eyebrows or mono labels.

## Global Constraints
- Branch `feat/rebuild`. Never commit to `main`. Each task ends with `npm run lint`, `npx tsc --noEmit -p tsconfig.app.json` and `npm run build` all passing.
- Text is never smaller than 16px. No eyebrows, uppercase mono labels, status dots, badges, `01/02` numbering, card trios or glow.
- Colours come only from CSS variables. Tokens are exactly the ones in spec § Tokens. The only accent is `--mark #F2E35A`.
- Font: Public Sans self-hosted at `public/fonts/public-sans.woff2`. Keep `public/fonts/OFL.txt` (add the Public Sans licence) and remove Figtree.
- Content comes from `src/content/portfolio.ts` only. Graduation is "Expected May 2027". Copy is plain first person with no em dashes in prose. Never invent facts.
- Every screenshot and the Fanatics photo still appear somewhere on the site.
- Each motion respects `prefers-reduced-motion: reduce` by showing the final state (`reducedMotion()` from `src/lib/flip.ts`, or a CSS media query).
- Keep: `src/lib/{router,routes,seo,contact,blog,resume,theme,prefetch,analytics}.ts`, `api/**`, `vercel.json`, `public/boot.js`, the View Transition morph (`img[data-shot]` to `.vt-shot`), the `Nav` phone dialog behaviour, and `Contact.tsx` form logic (restyle only).
- Any model-chosen subagent uses model `sonnet`, and reviewers use `opus`.

## Review Focus
1. **Evenly demo with bad input** (empty, `abc`, `-5`, `12.345`, `1e9`): no NaN and no crash. It shows a "Type an amount" line, rounds to cents and caps at $1,000,000. *Task 4 tests.*
2. **Width 320px and 200% zoom**: no horizontal page scroll in any section. The phone strip scrolls on its own. *Task 7 look check.*
3. **Keyboard**: Tab reaches every unfold button, Enter and Space toggle it, Esc folds it, and focus stays on the button. The tool picker works with Tab plus Enter. *Tasks 2 and 5.*
4. **Dark theme**: the marker underlay stays readable (light text on `#6B6320`), and the band numbers stay `--mark` on `#14161A`. *Tasks 1 and 3.*
5. **Tool picker for a skill no project uses**: such skills are never listed. *Task 5 test.*

---

### Task 1: Foundation — font, tokens, primitives, header, footer

**Files:**
- Create: `public/fonts/public-sans.woff2` (decode the base64 `src` in `docs/design-proposals/A-taste/font.css` with a small Node one-liner), and append the Public Sans OFL text from `docs/design-proposals/A-taste/OFL.txt` to `public/fonts/OFL.txt`
- Delete: `public/fonts/figtree.woff2`
- Modify: `index.html:75` (preload `public-sans.woff2`), `src/index.css` (replace tokens and base, keep the utility classes other pages use until Task 6), `src/components/primitives.tsx`, `src/components/Nav.tsx`, `src/components/Footer.tsx`, `src/components/ThemeToggle.tsx` (style only)
- Create: `src/components/Marker.tsx`

**Interfaces (produces):**
- `Marker({ children }: { children: ReactNode })`: a `<span class="mk">` that gets `.on` when 85% in view (IntersectionObserver, unobserve after). Under reduced motion it is on from the first render.
- Primitives: `ButtonPrimary` and `ButtonSecondary` (pill, min-height 44px, 17px, weight 600), `ButtonLink({ to?, href?, variant: 'primary' | 'secondary' | 'mark', children })` with the same look as an `<a>`, `SectionTitle` (`clamp(2.2rem,4.4vw,3.6rem)`, 630), `PageTitle` (statement size). `Shell` and `Wide` are kept, with `--content: 760px` and `--wide: 1320px`.
- CSS classes: `.mk`, `.mk.on`, `.band` (dark band surface), `.shot` (1px `--line` border, 6px radius), `.shot-phone` (18px radius).
- Header: name on the left, page links on the right, theme toggle and a **Résumé** pill (`ButtonLink variant="primary"` to `/resume`). It turns frosted (`backdrop-filter: blur(8px)`, `--bg` at 80%, hairline) after `scrollY > 24`. On phones it shows the name plus the Résumé pill plus the existing Menu dialog.

- [ ] Step 1: Decode the font. `npm run build` passes and `dist/fonts/public-sans.woff2` exists.
- [ ] Step 2: Write the tokens and base styles exactly per spec § Tokens, including the `:root[data-theme='dark']` overrides and `.mk` dark (`--mark` becomes `#6B6320` in dark).
- [ ] Step 3: Implement `Marker`, the button primitives and the header, then restyle the footer to 16px text-2 with the hairline above.
- [ ] Step 4: Run `npm run dev`. `/about` renders in Public Sans in both themes, with no console errors.
- [ ] Step 5: Lint, typecheck and build, then commit: `Rebuild tokens, type and header for the new design`.

### Task 2: Home opening, résumé lines, Fanatics photo

**Files:**
- Create: `src/components/UnfoldLine.tsx`, `src/components/home/Opening.tsx`, `src/components/home/ResumeLines.tsx`, `src/components/home/FanaticsPhoto.tsx`
- Modify: `src/content/portfolio.ts` (add `resumeLines` and `facts` below)

**Interfaces:**
- Consumes: `Marker`, `ButtonLink` (Task 1).
- Produces:
  - `UnfoldLine({ title, detail, aside, thumb?, defaultOpen?, children }: { title: string; detail: string; aside: string; thumb?: ImagePicture; defaultOpen?: boolean; children: ReactNode })`
    - Renders an `<h3><button aria-expanded aria-controls>` row with a grid of title / detail / aside / thumbnail (or a `+` that rotates 45° when there is no thumb).
    - The body region uses `grid-template-rows: 0fr` to `1fr` over 450ms `cubic-bezier(.2,.9,.25,1.08)`.
    - Esc while focus is inside folds it. Folded content is `inert`.
  - `portfolio.ts`:
    - `export const facts: { key: string; value: string }[]` with keys `Now`, `Stack`, `School`, `Based in`. Values are built from `experience[0]`, the stack `Elixir, Python, TypeScript, React, PostgreSQL, AWS`, `education` and `profile.location`.
    - `export const resumeLines: { id: string; title: string; detail: string; aside: string; facts: string[]; shot: ImagePicture; alt: string; to: string }[]` for Fanatics (`to: '/experience'`), MFP Coach and Oswego Dining. Facts are copied from the existing highlights and build text, 3 each.

- [ ] Step 1: Build `Opening`.
  - The statement is three lines in a `<h1>`: "Software engineer." / "Fanatics intern." / "Graduating <Marker>May 2027</Marker>." Each line rises from a mask with a 90ms stagger, using `cubic-bezier(.22,1,.36,1)` over 0.9s.
  - The lede is exactly: "This summer I built Product Builder's first API and an AI assistant at Fanatics. I'm looking for SWE internships and new grad roles."
  - Actions: Open my résumé (primary, `/resume`), Email me (`mailto:` from `profile.email`), LinkedIn.
  - The fact table is a `<dl>` at 17px, sitting right of the lede at ≥ 1024px and below it on smaller screens.
  - Put `id="opening-actions"` on the actions row (Task 5 watches it).
- [ ] Step 2: Build `UnfoldLine` and `ResumeLines`. Each line's body shows 3 facts on the left, with numbers wrapped in `Marker`, and the `Picture` shot (`className="shot"`) on the right. At ≤ 820px the shot goes under the facts.
- [ ] Step 3: Build `FanaticsPhoto` as a full-bleed `Picture` of `experience[0].photo` with a caption row: caption on the left, `period` on the right, 16px.
- [ ] Step 4: Temporarily render the three components at the top of `Home` (above the old content) and check them at 1440 and 390 in `npm run dev`. Check keyboard per Review Focus 3.
- [ ] Step 5: Lint, typecheck and build, then commit: `Add the fact-sheet opening and résumé lines`.

### Task 3: Fanatics numbers band

**Files:**
- Create: `src/components/home/FanaticsNumbers.tsx`
- Modify: `src/content/portfolio.ts` (add `fanaticsNumbers`), `src/index.css` (band styles)

**Interfaces:**
- Produces: `export const fanaticsNumbers: { value: string; countTo?: number; suffix?: string; title: string; text: string }[]` with exactly these 4 entries, taken from the Fanatics highlights:

| value | countTo | suffix | title |
|---|---|---|---|
| `36.5%` | `36.5` | `%` | One query matched three kinds of IDs |
| `37 ms` | `37` | ` ms` | Fast before any tuning |
| `3` | `3` | (none) | Shipped in 8 weeks |
| `86/86` | (none) | (none) | Fail closed, tested hard |

Write each `text` from the matching highlight sentence.

- [ ] Step 1: Desktop (≥ 1024px).
  - A `.band` section with two columns.
  - The left column is sticky (`top: 15vh`) and holds the Fanatics photo crop plus one big number (`clamp(3rem,7vw,7rem)`, `--mark`).
  - The right column holds 4 steps of title and text, each at least 70vh tall.
  - An IntersectionObserver with `rootMargin: '-45% 0px -45% 0px'` sets the active index. The active step is at opacity 1 and the others at 0.6. The number swaps with a 300ms translateY(30%) plus fade.
  - Under reduced motion the swap is instant.
  - Stack line under the steps: `experience[0].stack.join(' · ')`.
- [ ] Step 2: Below 1024px, show a 2×2 grid of all four numbers. Numbers with `countTo` count up over 1.1s when 40% visible (rAF). The final value is in the markup, so reduced motion and no-JS show it.
- [ ] Step 3: Check both layouts in dev and in both themes.
- [ ] Step 4: Lint, typecheck and build, then commit: `Add the pinned Fanatics numbers band`.

### Task 4: Work plates, Evenly demo, phone strip

**Files:**
- Create: `src/lib/split.ts`, `src/lib/split.test.ts`, `src/components/home/WorkPlates.tsx`, `src/components/home/SplitDemo.tsx`, `src/components/home/PhoneStrip.tsx`
- Modify: `package.json` (add `vitest` dev dependency and `"test": "vitest run"`)

**Interfaces:**
- Produces:
  - `parseAmountToCents(input: string): number | null`. Returns `null` for empty input, non-numeric input or amounts ≤ 0. Rounds to cents and caps at `100_000_000` cents.
  - `splitCents(totalCents: number, people: number): number[]`. Every share is `floor(total/people)`, and the first `total % people` people get +1 cent.
  - `WorkPlates({ projects }: { projects: Project[] })`: reused by `/work` in Task 6.

- [ ] Step 1: Write the failing tests in `src/lib/split.test.ts`:

```ts
expect(splitCents(10000, 3)).toEqual([3334, 3333, 3333]);
expect(splitCents(10000, 3).reduce((a, b) => a + b, 0)).toBe(10000);
expect(splitCents(1, 4)).toEqual([1, 0, 0, 0]);
expect(splitCents(700, 7)).toEqual([100, 100, 100, 100, 100, 100, 100]);
expect(parseAmountToCents('100')).toBe(10000);
expect(parseAmountToCents('12.345')).toBe(1235);
expect(parseAmountToCents('$1,234.50')).toBe(123450);
expect(parseAmountToCents('')).toBeNull();
expect(parseAmountToCents('abc')).toBeNull();
expect(parseAmountToCents('-5')).toBeNull();
expect(parseAmountToCents('1e9')).toBe(100_000_000);
```

- [ ] Step 2: Run `npx vitest run src/lib/split.test.ts`. Expect FAIL (module missing).
- [ ] Step 3: Implement `split.ts`. `parseAmountToCents` strips `$` and `,`, then uses `Number()`.
- [ ] Step 4: Run `npm test`. Expect PASS.
- [ ] Step 5: Build `SplitDemo`.
  - Heading: "Try how Evenly splits a bill".
  - One-line note: "Evenly stores money as integer cents and splits by largest remainder, so the shares always add back to the total. This is a small demo of that rule."
  - Controls: an amount input (`inputMode="decimal"`, labelled, default `100.00`) and people as 4 `aria-pressed` pill buttons (3, 4, 6, 7).
  - The result list is `aria-live="polite"`, with one row per person, "+1¢ remainder" in text-2 where it applies, and a total row reading "Adds up to $X".
  - Remainder rows flash `--mark` for 600ms (skip under reduced motion).
  - When the amount is `null`, show "Type an amount above zero." in place of the rows.
- [ ] Step 6: Build `WorkPlates`.
  - The first project is full width. The rest are two-up at ≥ 820px and one column below.
  - Each plate is a `Link` to `/work/:id` wrapping the first shot (`data-shot={project.id}`, `className="shot"`), then the title (28px, 630) with the year right-aligned, the tagline (17px text-2) and the stack (16px text-2, joined with ` · `).
  - Projects whose `shots` array is empty get a text tile on `--surface` with the tagline at 22px.
  - Hover scales the image 1.03 over 800ms.
- [ ] Step 7: Build `PhoneStrip`.
  - Heading: "Phone screens".
  - Contents: every `shot` with `kind === 'phone'` across `featuredProjects`, each with the caption "<Project> · <caption>" at 16px.
  - Layout: a native `overflow-x: auto` scroll-snap strip with 300px items (72vw on phones).
  - At ≥ 1024px, without reduced motion, the strip also gets `transform: translateX(calc(var(--p) * -12%))`, where `--p` is 0 to 1 as the section crosses the viewport (one passive scroll listener with rAF).
- [ ] Step 8: Lint, typecheck, test and build, then commit: `Add work plates, the Evenly split demo and the phone strip`.

### Task 5: Experience, tool picker, smaller projects, about, contact band, phone action bar, assemble Home

**Files:**
- Create: `src/lib/toolUses.ts`, `src/lib/toolUses.test.ts`, `src/components/home/ExperienceLines.tsx`, `src/components/home/ToolPicker.tsx`, `src/components/home/SmallProjects.tsx`, `src/components/home/AboutBlock.tsx`, `src/components/home/ContactBand.tsx`, `src/components/PhoneBar.tsx`
- Rewrite: `src/components/Home.tsx` (sections only, in spec order: Opening, ResumeLines, FanaticsPhoto, FanaticsNumbers, WorkPlates, SplitDemo, PhoneStrip, ExperienceLines, ToolPicker, SmallProjects, AboutBlock, ContactBand)
- Modify: `src/components/Contact.tsx` (styles only, so it reads on `.band`), `src/App.tsx` (render `PhoneBar` on every page)
- Delete: home-only CSS (`.proofs`, `.strip`, `.flow`, `.s-*`) and anything left unused in `src/lib/flip.ts` except `reducedMotion` and the `EASE_*` constants

**Interfaces:**
- Produces:
  - `pickableSkills(): { group: string; skills: string[] }[]`. Returns `skillGroups`, filtered to skills where `usesOf(skill).length > 0`, with empty groups dropped.
  - `usesOf(skill: string): string[]`. Returns names in this order: featured project titles, then `experience[].company`, then `otherProjects[].title`. An entry matches when any of its `stack` strings, lower-cased, equals the skill lower-cased or starts with `skill + ' '`, so "React 19" matches "React" and "Next.js 16" matches "Next.js".

- [ ] Step 1: Write the failing tests:

```ts
expect(usesOf('Elixir')).toEqual(['Fanatics']);
expect(usesOf('React')).toEqual(expect.arrayContaining(['Evenly', 'Centro Oswego Live', 'SUNY Oswego Facilities Services']));
expect(usesOf('react')).toEqual(usesOf('React'));
expect(usesOf('Nonexistent')).toEqual([]);
for (const g of pickableSkills()) for (const s of g.skills) expect(usesOf(s).length).toBeGreaterThan(0);
```

- [ ] Step 2: Run them and expect FAIL. Implement `toolUses.ts`, then run them and expect PASS.
- [ ] Step 3: Build `ExperienceLines`. Use `UnfoldLine` for each role: title = company, detail = title, aside = period. The body holds the summary, highlights as a list with numbers wrapped in `Marker` (regex `/\d[\d,.]*\s?(%|ms)?/`), and the stack. `defaultOpen` is set for index 0. Heading: "Experience".
- [ ] Step 4: Build `ToolPicker`.
  - Heading: "Pick a tool, see where I used it".
  - Left side: groups, each with a 16px text-2 group name and skill buttons (`aria-pressed`, min-height 44px, 17px). The pressed skill shows a `--mark` background.
  - Right side: every name from `usesOf` across all skills as rows. Rows not in `usesOf(selected)` go to opacity 0.3 over 300ms.
  - The default selection is `Python`.
- [ ] Step 5: Build the remaining sections.
  - `SmallProjects`: heading "Smaller things I built". Two columns of rows (title 630, blurb text-2, year), with a link where `url` exists.
  - `AboutBlock`: heading "About me". One paragraph built from `education` ("I'm finishing a B.S. in Computer Science at SUNY Oswego, graduating in <Marker>May 2027</Marker>."), then the leadership and recognition entries as rows.
  - `ContactBand`: `.band` with the heading "Hiring for an internship or new grad role?", a `ButtonLink variant="mark"` "Open my résumé", then email, LinkedIn and GitHub links at 18px, then `<Contact />`.
- [ ] Step 6: Build `PhoneBar`.
  - Shown only below 820px, as a fixed frosted pill 16px from the bottom with two 44px buttons: Résumé and Email.
  - It appears once `#opening-actions` has left the viewport. On pages without that element it shows after `scrollY > 200`.
  - Hidden on `/resume`.
  - Add `padding-bottom: 88px` to `body` below 820px so the bar never covers the footer.
- [ ] Step 7: Assemble `Home`, delete the old home code and CSS, and run `npm run dev`. Click through every section, check keyboard per Review Focus 3, then check both themes.
- [ ] Step 8: Lint, typecheck, test and build, then commit: `Assemble the new home page`.

### Task 6: Inner pages

**Files:**
- Modify: `src/components/SectionPage.tsx`, `src/components/Work.tsx`, `src/components/Experience.tsx`, `src/components/About.tsx`, `src/components/ProjectDetail.tsx`, `src/components/NotFound.tsx`, `src/components/PageRows.tsx`, `src/pages/Blog.tsx` and `src/pages/Resume.tsx` (class and style changes only, no logic changes), `src/index.css` (remove now-unused classes), `CLAUDE.md` (architecture lines for Home, fonts, tokens)

**Interfaces:** Consumes `WorkPlates`, `UnfoldLine`, `ExperienceLines`, `AboutBlock`, `ContactBand`, `Marker` and the primitives.

- [ ] Step 1: `/work`.
  - First an index by name: rows linking to `/work/:id` with the title at 28px, the tagline at 17px text-2 and the year. Rows indent 18px on hover over 350ms.
  - Then `WorkPlates`.
  - Then "Smaller things I built".
- [ ] Step 2: `/work/:id`.
  - Order: title (`PageTitle`), year and links (`ButtonLink` secondary for the live site and repo, `liveNote` at 16px), hero shot with `className="shot vt-shot"`, summary at 22px.
  - Build points come next as hairline rows, with numbers wrapped in `Marker`.
  - Then every shot: wide shots as stacked plates, phone shots as a scroll-snap strip.
  - Then a "Next project" link.
- [ ] Step 3: `/experience` = the Fanatics photo plus `ExperienceLines` with all rows. `/about` = `AboutBlock` plus education coursework plus `ToolPicker`. `/contact` = `ContactBand`.
- [ ] Step 4: Restyle Blog, Résumé and NotFound to the tokens: Public Sans, 16px minimum, pill buttons, hairlines. Keep all of their logic.
- [ ] Step 5: Update `CLAUDE.md`: the Home description, Public Sans in place of Figtree, the token names and `src/components/home/*`.
- [ ] Step 6: Lint, typecheck, test and build, then commit: `Restyle the inner pages for the new design`.

### Task 7: Verification pass

**Files:** fixes only, wherever the checks point.

- [ ] Step 1: Run `npm run build && npm run preview -- --port 4173`, then `node ~/.claude/skills/design-taste-frontend/scripts/look.mjs http://127.0.0.1:4173/ --kind portfolio --full`. Also run it on `/work`, `/work/oswego-dining` and `/experience`. Fix every FIX line and any REVIEW line about overflow, touch or headline wrap.
- [ ] Step 2: Check the Review Focus items 1 to 5 by hand in Chrome, at 320px, at 200% zoom, with reduced motion emulated and in dark theme. Note the results in the commit message.
- [ ] Step 3: Confirm there is no text under 16px with `grep -rn "text-\[1[0-5]px\]\|font-size: *1[0-5]px" src`. Expected: no matches.
- [ ] Step 4: Lint, typecheck, test and build, then commit: `Fix issues from the responsive and accessibility pass`.
