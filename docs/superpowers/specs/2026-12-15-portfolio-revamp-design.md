# Portfolio revamp design

Approved by the user on December 15, 2026, after the concrete direction was presented.

## Intent

Help a visitor understand Vandan's engineering practice, inspect his strongest real work, and reach his résumé or contact details. The portfolio must feel considered and distinctive and work well on mobile.

## Approaches

The chosen approach is a spacious blue-and-white portfolio built around actual product screenshots, with a short statement followed by selected work. A mostly typographic version retaining the current rows was considered; it would be quieter but would keep the strongest artifacts too small. Immersive effects would add complexity without helping the visitor evaluate the engineering.

## Direction

- A wide, shared page frame contains the navigation, landing page and footer; existing case studies, writing and forms retain their reading measure.
- A plain opening identifies Vandan as a software engineer, summarizes the work, and provides Work and Résumé actions.
- MFP Coach receives the largest project treatment. Oswego Dining and Evenly follow as companion projects. Each pairs a real screenshot with a specific engineering decision and its consequence.
- A Fanatics section pairs the existing office photograph with factual engineering evidence and a link to the complete experience page.
- The identity uses deep blue ink, clear blue actions, cool white surfaces and the existing Geist family at a larger, deliberate scale. Both light and dark themes remain usable.
- Mobile follows the same reading order in one column. Native dialog navigation, focus handling, responsive pictures, route prefetching, and reduced-motion support remain intact.

## Constraints

Use the existing React/Vite app, real content and assets. Preserve all public routes, working behavior, canonical metadata and data integrations. No new UI dependencies, speculative claims, decorative WebGL, global file changes, pushes or deployments. Work only in the experiment worktree.

## Reference decisions

The Juice Studio Okabe statement-led archive (11756603757832194, source 227–240) demonstrates a concise statement followed by substantial work. Its alternating-grid sibling (11756603757897729, source 82–91 and 458–469) demonstrates how media scale can distinguish projects. Both previews and source were inspected. These are composition references; no external code or images are copied.

## Acceptance

At 390, 768 and 1440 pixels, the opening communicates what Vandan builds and exposes the main actions. All selected projects reach their existing case studies. Images load without overflowing or shifting layout. The mobile menu supports keyboard trapping, Escape, navigation and focus return. Themes have readable contrast; reduced motion displays all content immediately. Lint, application TypeScript and build pass. The known clean-baseline Node TypeScript issue is reported separately if still present.
