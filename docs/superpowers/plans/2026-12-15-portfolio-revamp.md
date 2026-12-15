# Portfolio Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Make the engineering portfolio distinctive, immediately understandable and easy to browse on mobile.

**Architecture:** Keep the existing routing, data model and native controls. Compose the landing page from existing portfolio data and responsive pictures; add one wide site frame while retaining reading columns for detailed pages.

**Tech Stack:** React 18.3.1, Vite 5.4.8, TypeScript, Tailwind 3.4.13, vite-imagetools 9.0.3.

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-revamp-design.md`

## Global Constraints

Use real assets and facts, preserve routes and integrations, add no UI dependencies, edit only this worktree, do not push or deploy. Native execution was specified for this trial. The approved design governs routine implementation decisions.

## Review Focus

1. At 390px, long project copy and navigation remain reachable without horizontal overflow.
2. Both themes preserve readable text, focus and controls.
3. Native mobile menu traps focus, closes with Escape and restores the trigger.
4. Screenshot geometry is reserved; real artifacts remain legible and load at all checked widths.
5. Landing links, browser history and existing detailed pages continue to work with reduced motion.

### Task 1: Shared frame and tokens

**Files:** `src/index.css`, `src/components/primitives.tsx`, `src/components/Nav.tsx`, `src/components/Footer.tsx`

**Interfaces:** Keep `Shell` unchanged for reading content. Add `SiteShell({children, className})` for the wide frame. Reuse existing `Link`, `TextLink`, `ThemeToggle` and native dialog behavior.

- [x] Install existing lockfile dependencies and verify local types before dependent edits.
- [x] Define light/dark blue-white palette roles and responsive frame/typographic rules.
- [x] Adapt navigation and footer to the frame without changing routes or focus logic.
- [x] Check lint and application TypeScript; verify both theme contrast values.

### Task 2: Evidence-led landing page

**Files:** `src/components/Home.tsx`, `src/index.css`

**Interfaces:** Consume `featuredProjects`, `experience`, `profile` and existing `Picture`. `Home()` retains the same route and metadata.

- [x] Build the factual introduction, Work and Résumé entry points.
- [x] Add an MFP Coach feature and Dining/Evenly companion treatments using actual pictures and decision/consequence copy derived from the source data.
- [x] Pair the Fanatics photograph with experience evidence and a direct experience link.
- [x] Verify all landing actions target existing routes and mobile content order is intact.

### Task 3: Acceptance and handoff

**Files:** Development-only evidence document and screenshot artifacts outside the shipped bundle.

- [x] Run lint, application and Node TypeScript, and production build; distinguish known baseline failures.
- [x] Batch rendered checks at desktop, tablet and phone widths, including images, overflow, keyboard menu, history and reduced motion.
- [x] Inspect actual desktop/mobile screenshots, fix real findings together, and perform at most one confirmation round.
- [x] Run the Impeccable detector once on changed UI paths and assess relevant findings.
- [x] Record applied skills and decision evidence in a temporary ledger outside global directories; hand off changed paths, checks and limitations without pushing.

## Execution notes

The parent reviewed the written plan and confirmed execution under the user-approved direction. UI-only verification used the existing app and an external temporary Playwright runner; no test framework or runtime dependency was added to the repository. A fresh final review remained with the parent per the single-agent trial instruction.

Ruling: retain the existing Geist face and avoid replacing the site with a skill starter kit. The approved original direction, existing stack and asset preservation take precedence over a generic typography warning or a full-site template workflow.

Ruling: browser-native dialog behavior may hand Tab focus to browser chrome at its boundary; verify inert background and return to the dialog instead of adding a redundant custom focus trap.
