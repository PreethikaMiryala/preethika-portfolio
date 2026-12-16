# Preethika Miryala Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, editorial, interactive portfolio for Preethika Miryala whose centrepiece is a filterable archive of her Quiklee internship tasks.

**Architecture:** Next.js App Router, statically exported. All content lives in typed files under `data/`; sections under `components/sections/` only read from those. Pure logic (filtering, counts) lives in `lib/` and is unit-tested; visuals are verified with Playwright screenshots.

**Tech Stack:** Next.js (latest stable), TypeScript, Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Lenis, lucide-react, Vitest, Playwright (pre-installed).

**Spec:** `docs/specs/2026-12-16-portfolio-design.md`

## Global Constraints

- Colours: ivory `#F8F7F3`, ink `#111111`, beige `#D9CDBA`; accents blue `#7C93B8`, rose `#C9A3A0`, sage `#A7B49A`.
- Fonts via `next/font`: Anton (display), Archivo Black (hero), Inter Tight (body), JetBrains Mono (labels).
- Square corners by default; no gradients or glows; 1px ink rules.
- No invented metrics, outcomes, links, screenshots or responsibilities. Outcome renders only when `outcome` is set (all unset now).
- Training items are never shown as delivered work; they carry `kind: "training"`.
- No skill proficiency percentages. Skills = the brief's six groups only.
- Projects: empty placeholder slots only; no AI GitHub Assistant yet.
- Photo slots and `/resume.pdf` are placeholders, swappable by dropping files in `public/`.
- Everything animated respects `prefers-reduced-motion`; custom cursor only when `(pointer: fine)`.
- `output: "export"`; contact uses `mailto:` / `tel:` / external links only.
- Contact facts verbatim: miryalapreethika@gmail.com, 9392371176, Hyderabad, India, LinkedIn `https://www.linkedin.com/in/preethika-miryala-7bb6142a3/`, GitHub `https://github.com/PreethikaMiryala`, Medium `https://medium.com/@miryalapreethika`, Website `https://niliya-shree.netlify.app/`.

## Review Focus

- Filter returns zero tasks (e.g. a category with no match): shows an empty-state message, not a blank area.
- Task detail panel opened then Esc / backdrop click / filter change: closes cleanly and returns focus to the trigger.
- Task with missing fields (no tools, no outcome): panel omits the section instead of rendering empty headings.
- Project list empty or with one entry: slots still render; a project missing `liveUrl`/`githubUrl` hides that link.
- Reduced motion / touch device: no cursor, no parallax, content fully visible without animation.

---

### Task 1: Scaffold, design system, layout shell

**Files:**
- Create: Next.js app in `/home/user/preethika-portfolio` (`app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `tailwind` config, `next.config.ts`, `vitest.config.ts`)
- Create: `components/ui/SmoothScroll.tsx`, `components/ui/Cursor.tsx`, `components/ui/Reveal.tsx`, `components/ui/Magnetic.tsx`, `lib/useReducedMotion.ts`
- Create: `data/site.ts` (name, links, contact, nav items)

**Interfaces:**
- Produces: `useReducedMotion(): boolean`; `<Reveal as? delay? >` (masked slide-up on enter, static if reduced); `<Magnetic>` wrapper (pointer-fine only); `<SmoothScroll>` Lenis provider (off if reduced); `site` object with `{ name, email, phone, location, links: {linkedin, github, medium, website}, nav: {label, href}[] }`.

- [ ] **Step 1:** Scaffold with `npx create-next-app@latest . --ts --tailwind --app --eslint --no-src-dir --import-alias "@/*" --use-npm --yes`; install `framer-motion gsap lenis lucide-react`; dev: `vitest @vitejs/plugin-react jsdom @testing-library/react`.
- [ ] **Step 2:** Set Tailwind theme tokens from Global Constraints (colours, font families), load the four fonts in `app/layout.tsx`, set `output: "export"` and `images.unoptimized`.
- [ ] **Step 3:** SEO in `app/layout.tsx` `metadata`: title "Preethika Miryala — Portfolio 2026", description from the hero line, Open Graph, `lang="en"`.
- [ ] **Step 4:** Implement the five `components/ui` / `lib` pieces above.
- [ ] **Step 5:** Run `npm run build`; expected: success, `out/` produced.
- [ ] **Step 6:** Commit `scaffold design system`.

### Task 2: Content data and integrity tests

**Files:**
- Create: `data/types.ts`, `data/internship.ts`, `data/projects.ts`, `data/skills.ts`, `data/education.ts`
- Test: `data/data.test.ts`

**Interfaces:**
- Produces:
  - `type CategoryId = "easyecom"|"fynd"|"api"|"automation"|"dashboards"|"support"|"training"`
  - `type Task = { id: string; n: number; category: CategoryId; kind: "work"|"training"; title: string; summary: string; tools: string[]; tags: CategoryId[]; featured?: boolean; objective?: string; problem?: string; contribution?: string; outcome?: string; media?: string }`
  - `categories: { id: CategoryId; label: string; letter: string }[]`, `tasks: Task[]`, `filters: { id: "all"|CategoryId; label: string }[]` (labels exactly: All Work, EasyEcom, FYND Integration, API & Testing, Automation, Dashboards, Technical Support, Training).
  - `type Project = { id: string; title: string; overview?: string; problem?: string; features?: string[]; stack?: string[]; contribution?: string; image?: string; liveUrl?: string; githubUrl?: string; color: "blue"|"beige"|"sage"|"rose" }`; `projects: Project[]` (4 empty-slot entries, `title` "Coming soon").
  - `skillGroups`, `education`, `certification` typed per spec.
- Content rules: task titles/summaries copied verbatim from the user's brief (26 work + 6 training; spec lists them by category: A 9 incl. Hub & Lane Setup, B 5, C 3, D 2 automation, E 4, F 3). Python-Based Postman Automation has `tags: ["api","automation"]`. Hub & Lane and the two Apps Script tasks use only resume wording. Detail fields (`objective`, `problem`, `contribution`) are filled only by restating the supplied summary; no new facts.

- [ ] **Step 1: Write failing tests** in `data/data.test.ts`: `tasks.filter(kind==="work").length === 26`; `tasks.filter(kind==="training").length === 6`; ids unique; every training task has `category === "training"` and `kind === "training"`; no task has `outcome` set; every `tags` entry is a valid CategoryId; `filters.map(f=>f.label)` equals the eight labels in order; `skillGroups` has exactly 6 groups and no field named like `level`/`percent`.
- [ ] **Step 2:** Run `npx vitest run data` — expect FAIL (modules missing).
- [ ] **Step 3:** Write the data files.
- [ ] **Step 4:** Run `npx vitest run data` — expect PASS.
- [ ] **Step 5:** Commit `add typed content data`.

### Task 3: Filter logic

**Files:**
- Create: `lib/archive.ts`
- Test: `lib/archive.test.ts`

**Interfaces:**
- Consumes: `Task`, `CategoryId`, `tasks` from Task 2.
- Produces: `filterTasks(all: Task[], filter: "all"|CategoryId): Task[]` (matches `category` or `tags`, keeps order); `countByCategory(all: Task[]): Record<CategoryId, number>`.

- [ ] **Step 1: Write failing tests:** `filterTasks(tasks,"all")` has length 32; `filterTasks(tasks,"automation")` includes the Python-Based Postman Automation task and both Apps Script tasks; `filterTasks(tasks,"training")` returns only `kind === "training"`; `filterTasks([], "api")` returns `[]`; `countByCategory(tasks).easyecom === 9`.
- [ ] **Step 2:** Run `npx vitest run lib` — expect FAIL.
- [ ] **Step 3:** Implement both functions.
- [ ] **Step 4:** Run — expect PASS. Commit `add archive filter logic`.

### Task 4: Nav and Hero

**Files:** Create `components/Nav.tsx`, `components/sections/Hero.tsx`, `components/ui/PhotoSlot.tsx`; modify `app/page.tsx`.

**Interfaces:**
- Produces: `<PhotoSlot label? shape? />` — renders `/photo.png` if present, else beige silhouette frame labelled "PHOTO"; used by Hero and About.

- [ ] **Step 1:** Nav: fixed top bar, links from `site.nav`, resume link `/resume.pdf`, full-screen menu on mobile with `aria-expanded`.
- [ ] **Step 2:** Hero per spec: PREETHIKA / MIRYALA as per-letter spans with alternating tilt/offset (Archivo Black, `clamp` sizes filling the viewport), PhotoSlot overlapping between lines, beige "'26", four corner labels, exact intro sentence, EXPLORE MY WORK (smooth-scroll to `#internship`, Magnetic) and DOWNLOAD RESUME (`<a href="/resume.pdf" download>`), scroll indicator, masked staggered entrance (GSAP timeline; skipped if reduced motion).
- [ ] **Step 2b:** Do not create a fake `public/resume.pdf`; add `public/README.txt` explaining where to drop `resume.pdf` and `photo.png`.
- [ ] **Step 3:** Playwright screenshots at 1440×900 and 390×844 into the scratchpad; verify the name fills the width without overflow.
- [ ] **Step 4:** Commit `add nav and hero`.

### Task 5: About

**Files:** Create `components/sections/About.tsx`, `components/ui/Counter.tsx`.

**Interfaces:** `<Counter to: number decimals?: number />` animates on enter, renders final value if reduced motion.

- [ ] **Step 1:** Heading "A LITTLE ABOUT ME." asymmetric grid; the supplied four-paragraph text verbatim; lanyard ID card with PhotoSlot (CSS swing on hover, static when reduced); fact list (B.Sc. Computer Science, BITS Pilani – NxtWave of Innovation in Advanced Technologies, GPA `<Counter to={8.24} decimals={2}/>`, 2024–2027, Hyderabad, India).
- [ ] **Step 2:** Screenshot desktop and mobile. Commit `add about`.

### Task 6: Internship intro and JOURNEY index

**Files:** Create `components/sections/internship/Intro.tsx`, `components/sections/internship/JourneyIndex.tsx`.

- [ ] **Step 1:** Section `id="internship"`: QUIKLEE / Product Support Intern / Aug 2026 – Present, the supplied intro quote, huge "MY INTERNSHIP JOURNEY" heading.
- [ ] **Step 2:** JourneyIndex: outlined oversized word with beige numbers 01–05 (COMPANY, PLATFORMS, TASKS, AUTOMATION, LEARNINGS) linking to anchors; a company block, a horizontal-scroll platform strip (EasyEcom, FYND, Postman, Google Apps Script, Python), and a sub-block for AUTOMATION and LEARNINGS anchors.
- [ ] **Step 3:** Screenshot. Commit `add internship intro`.

### Task 7: Task archive (rail, filters, entries, detail panel)

**Files:** Create `components/sections/internship/Archive.tsx`, `CategoryRail.tsx`, `FilterBar.tsx`, `TaskEntry.tsx` (feature and compact variants), `TaskPanel.tsx`, `TrainingBlock.tsx`.

**Interfaces:**
- Consumes: `tasks`, `categories`, `filters`, `filterTasks`, `countByCategory`.
- Produces: `<TaskPanel task: Task | null onClose: () => void />` — dialog (`role="dialog"`, `aria-modal`, focus trap, Esc closes, restores focus); sections Objective / Problem / My Contribution / Tools & Platforms / Outcome rendered only when the field is non-empty; media placeholder.

- [ ] **Step 1: Write failing component tests** (`components/sections/internship/Archive.test.tsx`, Testing Library): clicking the "Training" filter shows only 6 entries and the note that these are learning activities; clicking a task title opens a dialog with that title; Esc closes it; a task without `outcome` shows no "Outcome" heading; a filter yielding zero results shows "No tasks in this view".
- [ ] **Step 2:** Run `npx vitest run components` — expect FAIL.
- [ ] **Step 3:** Implement. Desktop: sticky left rail (category letter, name, count, active indicator via IntersectionObserver, vertical progress bar); right column mixed layout (`featured` tasks wide with large number and media placeholder, others compact rows with number, title, summary, tool tags); filter change animates with Framer Motion `layout`/`AnimatePresence`. Mobile (<`md`): rail becomes sticky horizontal chip bar with counts and a thin progress line; panel becomes bottom sheet. Training block: beige background, heading "TRAINING & KNOWLEDGE ACQUIRED", no contribution field shown.
- [ ] **Step 4:** Run tests — expect PASS. Screenshot desktop and mobile with panel open.
- [ ] **Step 5:** Commit `add internship archive`.

### Task 8: Skills

**Files:** Create `components/sections/Skills.tsx`.

- [ ] **Step 1:** Six groups from `skillGroups` as a typographic index; hovering/focusing/tapping a group highlights its skills in a large type cloud (others fade to 25%); Lucide icons for groups; no percentages. Keyboard accessible (buttons).
- [ ] **Step 2:** Screenshot. Commit `add skills`.

### Task 9: Projects

**Files:** Create `components/sections/Projects.tsx`, `ProjectPanel.tsx`.

- [ ] **Step 1: Write failing test:** with a project lacking `liveUrl`, the panel shows no "Live demo" link; empty-slot project renders "Coming soon" and no link.
- [ ] **Step 2:** Run — expect FAIL. Implement: heading "SELECTED CREATIONS", tall vertical colour panels (blue/beige/sage/rose) with giant white numbers and hover lift; click opens panel with overview, problem, features, stack, contribution, media, links (each only if present). Parallax on panel background (off if reduced).
- [ ] **Step 3:** Run — expect PASS. Screenshot. Commit `add projects`.

### Task 10: Education, Certification, Contact, footer

**Files:** Create `components/sections/Education.tsx`, `Certification.tsx`, `Contact.tsx`, `components/Footer.tsx`.

- [ ] **Step 1:** Education: editorial timeline July 2024 → Aug 2027, GPA 8.24. Certification: ONLY AI ACADEMY — AI-ML, Oct–Nov 2026, certificate-style frame, three learning areas with the supplied text.
- [ ] **Step 2:** Contact: heading "HAVE AN IDEA? / LET'S MAKE IT REAL."; large `mailto:` link plus copy-to-clipboard button (fallback if clipboard unavailable); `tel:9392371176`; location; LinkedIn, GitHub, Medium, Website links with `target="_blank" rel="noopener noreferrer"`; minimal footer.
- [ ] **Step 3:** Screenshot. Commit `add education certification contact`.

### Task 11: Polish, accessibility, verification

- [ ] **Step 1:** Add section-to-section scroll reveals and a subtle page-load transition; ensure all animations gated by `useReducedMotion`.
- [ ] **Step 2:** Playwright at 1920, 1440, 768, 390 widths: no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`), no console errors, every external link `href` matches Global Constraints, Tab order reaches filters and panel. With `reducedMotion: "reduce"` emulation, all content visible.
- [ ] **Step 3:** `npm run lint && npx vitest run && npm run build` — expect all green.
- [ ] **Step 4:** Write `README.md` (how to add a task / project / skill, where to put photo and resume). Commit `polish and docs`.

### Task 12: Push to GitHub

- [ ] **Step 1:** `git init`, `.gitignore` (node_modules, .next, out), initial commits already made per task.
- [ ] **Step 2:** Call `offer_new_repository` with name `preethika-portfolio`; the user creates it. When confirmed, add the remote and `git push -u origin main`.

---

## Self-review notes

- Coverage: every spec section maps to Tasks 4–10; data rules to Task 2; filters to Tasks 3/7; reduced motion, SEO, responsive to Tasks 1/11; GitHub to Task 12.
- Counts: 9+5+3+2+4+3 = 26 work tasks, 6 training, matching tests in Tasks 2–3.
