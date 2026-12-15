# Portfolio revamp evidence

## Scope and result

Trial branch: `experiment/portfolio-skill-routing`, starting at fresh `origin/main` e374649. All work is in the dedicated `portfolio-skill-routing` worktree. The user approved the concrete blue-and-white, screenshot-led direction before implementation; the parent reviewed the written design and plan. The subagent performed the implementation and local verification. The parent handled the pull request.

The landing now explains Vandan's engineering scope, exposes Work and Résumé actions, features MFP Coach, Dining and Evenly with real screenshots and specific engineering choices, and pairs Fanatics experience with the existing office photograph. The shared navigation and footer use a wider frame; detailed pages keep their existing reading column, routes, integrations and native controls.

## Routing and decisions

The exact initial command was:

```sh
python3 ~/.claude/skills/skill-router/scripts/skill_router.py route "Revamp my engineering portfolio. Make it feel considered and distinctive, make it easy for a visitor to understand what I build and find my strongest work, and make it work well on mobile." --project "$PWD"
python3 ~/.claude/skills/skill-router/scripts/skill_router.py ui frontend --project "$PWD"
```

The route selected `frontend` and explicitly surfaced Juice Design and UI Component Arsenal, together with the implementation, accessibility and acceptance guidance below. They were not manually inserted into the initial shortlist.

| Guidance actually applied | Decision or evidence it changed |
| --- | --- |
| Superpowers brainstorming, writing-plans, executing-plans | Concrete direction was presented for approval; written scope and acceptance plan preceded code; execution stayed native in the isolated worktree. |
| Creative Web Planning | Primary visitor job is understanding and inspecting real work. A straightforward artifact-led composition beat immersive effects that would add no evaluation capability. |
| Frontend Design | Real artifacts sit beside claims. Different project scales establish priority instead of repeating identical small text rows or generic feature cards. Each project includes a real engineering decision and consequence. |
| Juice Design | Inspected two relevant archived previews and their matching source. Transferred statement-to-work sequencing, consistent edges and varied media emphasis, while retaining original identity and real portfolio content. |
| Interface Principles | Clear Work/Résumé actions, visible menu escape, single-column mobile order, native dialog semantics and 44px-or-larger principal actions. |
| UI Component Arsenal | Existing Picture, Link, project data, ThemeToggle and native dialog covered the required component classes. No new UI dependency or external component copy was necessary. |
| Version-Grounded Coding | Lockfile resolved React 18.3.1, Vite 5.4.8, Tailwind 3.4.13 and vite-imagetools 9.0.3; installed React types and existing component APIs were read before using them. |
| ECC frontend-patterns | Stateless project composition consumes existing data. Routing, prefetching, lazy résumé/blog boundaries and existing state ownership remain intact. |
| Modern CSS | Intrinsic grid tracks, clamp type/spacing, aspect ratios, logical properties and a separate wide frame preserve the reading layout without viewport JavaScript. |
| ECC frontend-a11y | Native links, semantic headings/sections, meaningful image text, keyboard focus and native dialog behavior retained and exercised. |
| Motion Craft | New feedback uses named 120ms/expo-out tokens; no scroll reveals or passive animation were added. Existing reduced-motion final states remain visible. |
| Impeccable polish | Bounded rendered review, compact first-viewport composition, actual contrast checks, consistent image geometry and one mechanical detector pass. The only detector finding was the existing Geist face; retaining it follows the approved direction and avoids unrelated font churn. |
| Webapp Testing and Superpowers verification-before-completion | Current-code screenshots and explicit behavior assertions support acceptance rather than source-only claims. |

Taste Skill and App Transformer were evaluated. Their full starter/template pipelines were not adopted: the approved original direction and preserving the app/content took precedence. The personal Vandan UI System was not used.

Skills were recorded once each with Skill Router `record <exact-name> --project "$PWD" --out /tmp/portfolio-routing-skill-ledger`. No global skill files or global usage ledger were edited.

## Sources and reuse

Juice reference previews and sources actually inspected:

- Studio Okabe statement-led, design `11756603757832194`: source lines 227–240 (`560px` statement measure and fluid typography) and archived preview.
- Studio Okabe alternating grid, design `11756603757897729`: source lines 82–91 (common two-column grid) and 458–469 (`4 / 3` project media), plus archived preview.

Local archive root: `~/.local/share/design-reference-library/juice/`. These are composition references, not vendored code. No external images, screenshots, copy or component source were shipped.

Arsenal resource map was checked for navigation, links, media and layout patterns. The local baseline was sufficient:

- `src/components/primitives.tsx`: responsive AVIF/WebP/JPEG Picture with reserved dimensions, reading Shell and TextLink.
- `src/components/Link.tsx`: native link semantics, internal routing and route prefetch.
- `src/components/Nav.tsx`: native modal dialog, Escape, scroll preservation and focus return.
- `src/components/Work.tsx`: existing project/thumbnail rendering and full project list.
- `src/content/portfolio.ts`: real project and experience content and optimized image imports.

The new SiteShell deliberately leaves Shell untouched. Selected projects are looked up by stable IDs, so changing the project-list order cannot pair a screenshot with another project's engineering description.

## Verification

Commands:

```sh
npm run lint
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.node.json --noEmit
npm run build
git diff --check
node /tmp/portfolio-routing-qa/check.cjs
```

All passed in the worktree. The parent identified a pre-existing clean-checkout Node-type dependency gap: parent-directory `@types/node` masked it here. Pinning the Node types as a development dependency resolved the clean-checkout failure. Lint, both TypeScript checks, and the build passed again after a fresh install.

The browser runner uses Playwright 1.57.0 installed only under `/tmp/portfolio-routing-qa` and installed Google Chrome 159. It replaced unavailable Python Playwright and a Chrome MCP profile-lock failure. No repository browser dependency was added.

Rendered checks at 1440×1000, 768×1024, 390×844 and 320×740 found no horizontal overflow and four loaded landing images at every width. Final first screenshot begins at y=664 on desktop and y=751 at 390px, improved from approximately 835/928 in the initial review. At 320px, the layout remains usable and naturally longer.

Behavior checks passed: keyboard Enter opens the menu; Close receives focus; Tab traversal does not reach inert background content; Escape restores Menu focus; menu navigation closes the dialog; MFP case study navigation and browser history work; the detailed page fits 390px; dark theme persists after reload; reduced-motion CSS removes the page animation and keeps all content visible. No uncaught page errors were observed. Native Chrome may briefly focus browser chrome when Tab leaves the final dialog element; the test honors native behavior rather than adding an unnecessary custom trap.

Measured light text contrast: primary text 13.52:1 on canvas, secondary text 5.23:1 on hero and 5.28:1 on footer surface; muted metadata 4.61:1 on its canvas. Dark primary/secondary text exceeds 7.7:1 on the used surfaces. Actual screenshot pixels were reviewed at desktop, tablet and phone sizes in both themes. The final pass tightened the intro and grouped the graduation date after the initial rendered review.

Build retains existing Browserslist-age and lazy résumé chunk-size warnings. No new runtime dependency was introduced. Contact submission, live production integrations, deployment preview and cross-browser testing were outside this local visual trial.

Artifacts: `/tmp/portfolio-routing-qa/evidence/` contains `results.json`, `home-1440.png`, `home-768.png`, `home-390.png`, `home-dark-390.png` and `home-dark-1440.png`. The runner and build log remain beside that directory for parent review.
