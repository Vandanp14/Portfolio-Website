# Design D (final) — "The résumé, unfolded", fact-sheet opening

Chosen 2026-12-18 by Vandan: a mix of A (taste skill), C (Juice) and parts of B. Base is A: no eyebrows, no uppercase mono labels, no status dots, no tiny secondary text. C supplies the opening structure and the phone layout. B supplies the pinned Fanatics numbers.

## Rules
- Reader: recruiters from LinkedIn or the résumé first, engineering managers second. The résumé and email must be one tap away on every screen.
- Minimum text size is 16px, including captions, dates and stack lines. Structure comes from type scale, space and hairlines, not labels.
- Content comes from `src/content/portfolio.ts`. Graduation is **May 2027**. Use plain first-person student voice with no em dashes. Show all screenshots and the Fanatics photo.
- Keep all routes, page structure, the contact form, the résumé viewer, the blog, the API and SEO. This is a front-end rebuild only.

## Tokens
- Light: `--bg #F6F7F5`, `--surface #FFFFFF`, `--text #14161A`, `--text-2 #50555D` (≥7:1), `--line #DADDD8`, `--mark #F2E35A`.
- Dark band (Fanatics numbers and contact), the same in both themes: `--band #14161A`, `--band-text #F3F4F1`, `--band-2 #B4B8BE`, and numbers in `--mark`.
- Dark theme: `--bg #0E1012`, `--surface #171A1D`, `--text #ECEDEA`, `--text-2 #A9AEB5`, `--line #2A2E33`. In dark mode the marker becomes a `#6B6320` underlay and the text stays light.
- Font: **Public Sans** variable, self-hosted (`public/fonts/public-sans.woff2`, keep `OFL.txt`). Replaces Figtree.
- Type scale:
  - 16 small
  - 18 body (1.55 leading)
  - 22 lede
  - 28 row titles
  - `clamp(2.2rem,4.4vw,3.6rem)` section titles at weight 630
  - statement `clamp(2.6rem,6.4vw,6.2rem)` at weight 630, leading 1.0
  - numbers `clamp(3rem,7vw,7rem)` at weight 630 in tabular figures
- Radii: 6px for screenshots, 18px for phone shots, pill for buttons. No shadows except the phone action bar.

## Motion
Each move explains something, and every one respects `prefers-reduced-motion`.
1. **Marker sweep.** A yellow underlay draws left to right behind key facts when they enter view, using IntersectionObserver. It stays drawn after that. With reduced motion it is already drawn.
2. **Statement rise.** The three statement lines rise from a mask, 90ms apart, using `cubic-bezier(.22,1,.36,1)` over 0.9s. With reduced motion the lines are already in place.
3. **Unfold.** Résumé lines and experience rows expand in place using a grid-rows transition from 0fr to 1fr over 450ms. The row's thumbnail fades as the full shot appears. The control is a button with `aria-expanded`, and Esc folds the row.
4. **Pinned Fanatics numbers** (from B). On desktop, a dark band holds the photo and one big number in a sticky column. Four text steps scroll past, and each step swaps the number (36.5%, 37 ms, 3, 86/86) with a vertical slide. Inactive steps sit at 0.6 opacity to keep contrast. With reduced motion the swap is instant. On phones the band is a 2×2 grid of numbers that count up when they come into view.
5. **Phone strip.** A native horizontal scroll-snap strip. On desktop it also drifts sideways with page scroll, driven by one `--p` variable.
6. **Evenly split demo.** Changing the amount or the number of people updates the shares live. The rows that get a remainder cent flash with the marker.
7. **Tool picker.** Picking a skill dims the projects and roles that don't use it, with a 300ms opacity change.
8. The page fade and the View Transition morph from `img[data-shot]` into `.vt-shot` stay as they are. The header turns frosted with a hairline after 24px of scroll.
- No cursor follower. No reveal-on-scroll for whole sections, so content is always present.

## Home sections
1. **Opening** (C's structure, A's voice). The header has the name on the left, links on the right and a **Résumé** pill.
   - Statement: "Software engineer. / Fanatics intern. / Graduating May 2027." with the marker on "May 2027".
   - Lede: "This summer I built Product Builder's first API and an AI assistant at Fanatics. I'm looking for SWE internships and new grad roles."
   - Actions: Open my résumé (primary), Email me, LinkedIn.
   - To the right, a fact table at 17px with plain sentence-case keys: Now, Stack, School, Based in.
2. **Résumé lines** (A). The three lines that matter most, each with a thumbnail at the end: Fanatics, MFP Coach and Oswego Dining. Each unfolds into 3 facts and its shot.
3. **Fanatics photo**, full bleed with a caption row (C).
4. **Fanatics numbers**: the pinned dark band (B). Stack line under it.
5. **Selected work**: plates (C). MFP Coach runs full width, then two-up plates for Oswego Dining, Evenly, Transit Ledger, MINT and Centro. ATS Résumé Tailor and HigherEdJobs Review get text tiles. Each plate shows title, year, tagline and stack at 16px, and links to `/work/:id`.
6. **Try how Evenly splits a bill** (A), labelled as a small demo of the real rule.
7. **Phone strip** with all phone shots and a caption under each.
8. **Experience**: five résumé lines (A). Fanatics is open by default.
9. **Pick a tool, see where I used it** (A).
10. **Smaller things I built**: two columns of rows.
11. **About**: one paragraph, plus education, recognition and leadership.
12. **Contact** on the dark band (C). Headline "Hiring for an internship or new grad role?", a marker-yellow résumé button, email, LinkedIn, GitHub and the existing form. No giant wordmark.

## Other pages
- `/work`: browse by name (A's index rows, without the cursor follower), then the plates.
- `/work/:id`:
  - opens with the title at section-title size, year and links
  - then the hero shot as the VT target
  - then the summary
  - then the build points as rows, with numbers marked
  - then every shot, wide shots as plates and phone shots as a strip
- `/experience`: all résumé lines. `/about` and `/contact` reuse the home sections. `/blog`, `/resume` and NotFound are restyled with the tokens, and the viewer itself is unchanged.

## Phone (≤ 820px, C's model)
- The header shows the name and the Résumé pill. The menu is a full-screen sheet, as it is now.
- A **pinned bottom bar** with Résumé and Email appears once the opening actions scroll out of view. It's a frosted pill with 44px targets.
- The opening stacks left-aligned. The fact table keeps a key column. Résumé lines become full-width rows with the thumbnail on the right, and when one unfolds the shot sits under the text.
- Fanatics numbers go 2×2. Plates go to a single column. The Evenly demo stacks. The tool picker uses chips that wrap, with 44px targets.
