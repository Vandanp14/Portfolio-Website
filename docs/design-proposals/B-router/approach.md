# How Design B was made

## 1. Route commands and what came back

I ran these from the project root, with `--project` set to the repo path.

1. `python3 ~/.claude/skills/skill-router/scripts/skill_router.py route "redesign a recruiter-facing software engineer portfolio with expressive motion, Vite React Tailwind" --project "$PWD"`
   It returned the `ui frontend` workflow: creative-web-planning, design-taste-frontend, juice-design, frontend-design, interface-principles, ui-component-arsenal, version-grounded-coding, ecc:frontend-patterns, modern-css, ecc:frontend-a11y, animate, impeccable, webapp-testing. Ranked candidates were ecc:vite-patterns (8.5), site-architect (8.4) and web-alive (7.1).
2. `... route "ui frontend portfolio scroll motion" --project "$PWD"`
   It returned the `motion` workflow: animate, ui-component-arsenal, webapp-testing, with specialists animation-systems, motion-craft, scroll-experiences, gsap and animated-backgrounds. design-taste-frontend ranked top (28.8 and 27.2) and frontend-design-direction third.
3. `... find "scroll narrative sticky pinned storytelling" --project "$PWD"`
   Top hit was scroll-experiences (51.5), then gsap-scrolltrigger-storytelling (49.3), then web-alive (10.5).

## 2. Skills picked and rejected

Picked:
- **creative-web-planning**: the brief is open, so it forces a visitor job before any visual idea. My job was "understand the background, then decide to open the résumé". That ruled out 3D or canvas ideas.
- **frontend-design**: the strongest guidance on designing from real evidence (screenshots, the office photo) and a list of generated-page tells. I used the list as a ban list.
- **scroll-experiences**: the right owner for pinned stat swaps and a stage that follows scroll. Its decision table says to use the cheapest tool, so I used `position: sticky` plus IntersectionObserver and no GSAP. Its hard bans (no scroll-jacking, content readable without the effect, a reduced-motion path) became the motion rules.
- **animate**: gate on how often something happens, use fixed easing and duration values, and keep press feedback.
- **interface-principles**: always-visible primary action, specific button labels, no scroll fade-ins by default, nothing essential on hover.

Rejected:
- design-taste-frontend, juice-design and vandan-ui-system: excluded by the brief (covered by other designs or banned).
- gsap-scrolltrigger-storytelling and web-alive: heavier than needed. A library for two sticky chapters adds weight and CSP and bundle cost.
- site-architect and vite-patterns: they own stack and build choices, and the stack is fixed.
- ui-component-arsenal, version-grounded-coding: no new UI dependency was needed.
- impeccable, webapp-testing: not opened. I checked the render with the agent-browser CLI instead.

## 3. Design decisions

**Palette.** Frontend-design lists cream with terracotta, and near-black with acid green, as common generated looks. I chose a cool blue-grey ground `#EEF1F6`, navy ink `#0B1F3A` instead of black, and one cobalt signal `#2F4FFF`. The Fanatics photo has a navy wall and a red logo, so navy ties the chapter to the real artifact. Alternative dropped: dark-first, because recruiters often open links in bright office settings and A already took cool paper white, so a navy and cobalt pair gave the owner a real choice.

**Type.** Bricolage Grotesque has optical size and width axes, which made the one expressive moment possible (the name opens from narrow and light to wide and heavy on load). Body is Instrument Sans so the two are clearly distinct. Alternatives dropped: a serif display (common tell), and Figtree, the current font, because the owner asked for a new look.

**Hero.** The name at poster size, a plain lede with graduation and the ask, four actions, the office photo uncropped past the person, and a Now, School, Stack fact row. Evidence driver: the recruiter arrives from LinkedIn or the résumé and needs name, role, date and next step in three seconds. Open résumé is also pinned in the nav. Alternative dropped: three résumé lines under the title (A's idea, which I later said I would steal).

**Pinned Fanatics chapter.** It is the headline experience, and the portfolio data has four strong numbers (36.5%, 37 ms, 3 features in 8 weeks, 86/86). Frontend-design says to pair each claim with its context, so each step keeps its measurement caption. Scroll-experiences supplied the sticky graphic plus stepped text pattern. Alternatives dropped: a four-number grid (reads as a stats strip), and a 3D or animated diagram (no real asset, and the job is reading evidence).

**Project stage.** A sticky screen on the right follows the project at mid-viewport, with a `clip-path` wipe and thumbnails for the other shots. It keeps the claim and its proof side by side, which frontend-design asks for. Each project shows one decision and its consequence, not a feature list. Two projects have no screenshots, so they show one real number (383 tests, 5 categories) as a typographic card. Alternatives dropped: a card grid, and a hover preview (invisible to touch and keyboard).

**Phone layout.** The stage cannot work on a narrow screen, so each project carries its own scroll-snap row of screenshots, and the Fanatics number pins as a bar. A separate "On a phone" strip shows 13 phone shots at actual aspect ratio. Cost I accepted: the pinned bar uses about 140px of an 844px screen.

**Motion budget.** One load moment and two scroll-linked chapters, plus a progress line. Animate's frequency gate and scroll-experiences' bans drove this: no scroll hijack, no custom cursor, no per-section fade-ins. Every move has a reduced-motion state. Alternative dropped: a cursor-following preview, because it does nothing on touch.

## 4. What I would change now

The owner preferred A and C, disliked small text nobody reads and eyebrow-style labels, liked highlighter motion, and liked C's phone layout. Knowing that:

- Remove the small caption-style text: the fact row's tiny "Now, School, Stack" labels, the muted 0.85rem photo caption, the small stat captions, and the small gray stack lines. Fold each into the sentence it belongs to, or drop it.
- Raise the dimmed inactive steps (opacity .28) to readable, or drop dimming. It was my own accessibility failure.
- Add a highlighter sweep on key facts in the Fanatics and project text, as A does, in place of my dimming, since the owner liked that kind of motion. It also reads as a recruiter's own gesture.
- Take A's opening, three résumé lines under the hero, which is quicker recognition than my fact row.
- For phone, follow C's layout rather than mine. The pinned navy bar costs too much height.
- Keep what worked: the always-visible Open résumé button, the number-led Fanatics story, the decision-and-consequence line per project, and the low build cost.
