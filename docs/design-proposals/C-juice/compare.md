# Design C (Juice) vs Design A (Taste, "résumé unfolded")

Compared from A's `spec.md` (no A mock was available when written).

| Axis | A | C |
|---|---|---|
| 3-second clarity | Centered name, poster title, three résumé lines with thumbnails. Strong echo of the résumé the recruiter just read. | Left statement ("Software engineer. Fanatics intern. Graduating May 2027."), status line, fact table, résumé button in header and hero. Everything a recruiter scans for sits in one screen. |
| Distinctiveness | Highlighter marker and unfold interactions are memorable and tied to the résumé idea. | Dark anchor card with lime numbers and drifting type are polished but closer to a good modern template. A is more original. |
| Motion fit | Every move is a recruiter gesture (marker, unfold). Cursor-follow preview and scroll-scaled shot add risk and need touch fallbacks. | Calmer: line rise, count-up, one scroll variable. Safer, less memorable. |
| Phone | Rows and thumbnails reflow; hover preview becomes inline. | Pinned Résumé/Email bar is a clear win for recruiters on phones. |
| Build cost / risk | High: View Transitions for unfold, cursor follower, scroll-scaled pin, interactive Evenly demo, skill-to-project highlighting. | Medium: plates and rows are plain CSS, one rAF loop, `<details>`, one IntersectionObserver. Fewer states to break. |
| Accessibility | Unfold needs focus management and Esc handling; marker is decorative but must keep contrast. | Native `<details>`; contrast measured; lime never carries text on light. Mono 12px labels are small but pass 4.5:1. |

## Where A is better
- A stronger single idea (the page repeats the résumé's own lines), which suits the LinkedIn-to-site path.
- Interactive proof: the bill-split demo shows engineering rather than telling.
- More original look; mine leans on Juice conventions.

## Where C is better
- Faster scan: facts and the Fanatics numbers appear before any interaction.
- Lower build risk and less JS.
- Phone action bar and persistent Résumé pill.
- All ten phone screenshots shown on the home page.

## What I would steal from A
1. Marker sweep on key facts, replacing my lime numerals on light sections.
2. The Evenly "try the decision" demo.
3. Résumé lines unfolding into their proof, as the Experience pattern.
4. Actual-size screenshot moment for Oswego Dining.
