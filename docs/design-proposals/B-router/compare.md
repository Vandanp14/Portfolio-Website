# B (pinned résumé) vs A (résumé, unfolded)

Compared against `A-taste/spec.md` only; no A mock was available. Both use graduation May 2027.

## 3-second clarity
Both state name, role, graduation and ask. B adds a labelled fact row (Now, School, Stack) and a permanent Open résumé button in the nav. A puts the three best résumé lines under the title, closer to what the recruiter just read on LinkedIn, so "same person" lands faster. A's centered opening nav has no résumé button. Edge: B for actions, A for recognition.

## Distinctiveness
A's marker plus résumé-line idea is quiet and conceptually clear but looks like many good editorial sites. B's variable-width name, navy chapter and cobalt contact band are louder and more memorable, though pinned-stage scrollytelling is a known pattern. Edge: B for impact, A for concept.

## Motion fit
A has four moves (marker, unfold, actual-size scale, cursor follower); the unfold is visitor-controlled, which suits recruiters. The cursor follower is the weakest idea in either design for this audience: useless on touch and a gimmick on laptops. B has one load moment and two scroll-linked chapters, no clicks needed, so a fast scroller sees dim steps. Edge: A for control, B for lower annoyance risk.

## Phone
A: lines become rows and unfold in place, natural on touch. B: stage removed, screenshots inline in snap rows, but the pinned stat bar eats about 140px of 844. Edge: A slightly.

## Build cost and risk
- A: View Transitions for shared thumbnails, `animation-timeline: view()` plus fallback, spring expand, cursor lag, a split-bill demo and skill-to-project highlighting. The demo and highlighting are real new logic.
- B: sticky and IntersectionObserver, a `clip-path` transition and a variable font. No libraries, no new data logic. Needs Bricolage self-hosted (OFL) in place of Figtree. Edge: B, clearly.

## Accessibility
B: `#52607A` on `#EEF1F6` is about 5.6:1; white on cobalt about 6.3:1; `#9FB0D6` on navy about 7:1. Inactive Fanatics steps at opacity .28 fail contrast until active; the build should use at least .6 or drop dimming. Thumbnails are real buttons. A: highlighter keeps dark ink so contrast holds; unfold is keyboard-operable by spec; the cursor follower must be pointer-fine only. Edge: A on keyboard story, B on simplicity; B must fix dimming.

## Where A is better
Visitor-controlled interaction (unfold), the Evenly split-bill demo as proof of engineering judgment, and the tool picker linking skills to projects.

## Where B is better
Louder identity, always-on résumé action, a stat-led Fanatics story, much lower build risk, nothing hover-dependent.

## What I'd steal from A
1. The three résumé lines (Fanatics, MFP Coach, Oswego Dining) as a strip under B's hero.
2. The Evenly "try the decision" demo.
3. The skill picker that highlights projects using a skill.
4. Unfold-in-place for roles on Experience.
5. Its rule that every number carries its measurement context.
