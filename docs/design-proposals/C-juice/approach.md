# Design C approach and decisions

## 1. What I read, in order, and what I took

1. `~/.claude/skills/juice-design/SKILL.md`. Gave the read order (index, archetype, principles, one case card, raw source only to verify) and the rule to state the visitor's next decision before choosing visuals. Mine: open the résumé or send an email.
2. `wiki/index.md`, then `wiki/archetypes/portfolio.md`. Gave the portfolio profile: neutral ground, hairlines, small UI type, photo-led plates, one inquiry path, and the recurring failures (muted labels under AA, plates that are not links, forms with no backend).
3. `wiki/contrasts/new-grad-portfolio.md`. Three answers to a new-grad brief, each with its cost: portrait plus ledger (placeholders), one tiny size and availability line (thin info), blueprint concept (meaningless bars). It pushed me toward dense real proof and away from a decorative concept.
4. `references/visual-style.md`, sections 1 to 6 and the locked type ladders. Took the eight traits: weight 400 display with tight tracking, big and small scale contrast, hairlines instead of shadows, one radius family, photo-led layout, expo easing, one accent. Took the marketing ladder, pill buttons at 44px, and the anti-pattern list.
5. `wiki/principles/` motion files: slow-small-reveals, gate-reveals-fail-open, single-variable-parallax. Took 10px travel, 750ms reveals, a `.js-motion` gate, and one scroll variable.
6. `wiki/lessons.md` L01, L04, L06. No `font:` shorthand with `inherit`, measure contrast, reveals must fail open. I checked muted `#66665F` on `#F4F4F2` at about 5.2:1.
7. `wiki/designs/11756603757832194.md` and its `source.html` (Studio Okabe, statement-led). Took the `--inset-x` clamp, `cubic-bezier(.22,1,.36,1)`, the header that is transparent then frosted, and the statement-first opening.
8. Phone and product-ui recipes (Activity Zones, Halcyon) in `visual-style.md`. Took the dark anchor card with one accent and one big numeral.
9. A's `spec.md`, only to avoid duplicating it and to write `compare.md`.

I did not open the raw deconstruct files or the full corpus. The recipes and one source file were enough.

## 2. Decisions, drivers, and dropped alternatives

**Canvas `#F4F4F2` and one lime accent `#D9EC63`.** Driver: trait 1 (quiet canvas, one accent) and the contrast lesson, since lime needs dark text. Lime appears only on black or as a small tag. Dropped: orange `#E8571F`, which is the commonest Juice accent but white text on it is about 3.8:1; and a no-accent design, which would have left the Fanatics numbers without emphasis.

**Inter plus IBM Plex Mono labels.** Driver: lesson L05 (use fonts from the guide) and the marketing ladder with 12px caps labels. Mono was meant to read as engineer. Dropped: a serif hero (Newsreader), which is the commonest Juice pairing but felt wrong for a backend-leaning engineer; and Figtree, which the site already uses, because it would not have looked like a redesign.

**Statement hero with a fact table.** Driver: the Okabe statement opening and the "next decision" rule. A recruiter wants role, status, and dates without reading a paragraph, so the fact table repeats them as key and value rows. Dropped: an image-first hero (Fanatics photo on top), which hides the text a recruiter scans for; and a centered name, which A already uses.

**Dark anchor card with lime numbers.** Driver: the dark-card-plus-accent recipe. The Fanatics internship is the headline fact, so it gets the only dark float on the page, with four measured numbers. Dropped: a plain list of bullets, and a second dark card for another project, which would dilute the emphasis.

**Plate grid for work.** Driver: portfolio archetype (plates, caption row, alternating widths). MFP Coach is full width, the rest are two-up, and text tiles in honest sand and stone stand in for the two projects with no screenshots (lesson L03). Dropped: a text index with a hover preview (A's route), because hover does nothing on phones; and a masonry grid, which crops screenshots badly.

**Phone bottom bar.** Driver: the phone recipe's frosted bar and the recruiter job. Résumé and Email stay reachable at any scroll depth. Dropped: a tab bar for sections, since this is a document, not an app.

**Motion budget.** Driver: the three motion principles. Expressive in the opening (line rise) and the proof (count-up), then one scroll variable for photo parallax, the ticker, and the phone strip. Everything else is a 750ms reveal and hover. Dropped: cursor followers, pinned scroll scenes, and per-element parallax. Each adds touch and reduced-motion cost, and the owner's liking for motion is better served by a few clear moves than many.

## 3. What I would change now

The owner liked the phone layout and the opening, and rejected the eyebrows, uppercase mono labels, the status dot, and small text. I agree with that read: those were reflexes from the portfolio recipes, and they carry little information.

- Remove every section label ("Latest role", "Selected work", "Toolbox") and the mono caps in the fact table. Let the 52px section titles do the work, or drop the titles where the content is obvious.
- Remove the lime status dot and the status line. Put "Open to SWE internships and new grad roles" into the lede sentence in normal body size, where it will be read.
- Fact table keys become plain 14px ink text, not mono caps, or the table becomes two plain lines.
- Raise the floor for text to about 15px. The chips at 12px, captions at 12.5px, small-project blurbs at 14px, and mono dates at 13px should all move up, and many chips can go (keep stack lines for Fanatics and the top projects only).
- Keep: the three-line statement, the hero actions, the pinned Résumé and Email bar on phones, the dark Fanatics card with the four numbers, the line-rise and count-up motion.
- Borrow from A: the marker sweep behind key numbers (replacing lime numerals on light sections), and résumé-line rows that unfold into proof, for Experience.
- Drop the giant footer wordmark and the ticker if the result feels busy; both are decoration, not content.
