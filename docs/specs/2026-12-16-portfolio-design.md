# Preethika Miryala — Portfolio Design

## Intent
A custom, editorial portfolio for Preethika Miryala (CS student, Product Support Intern at Quiklee) that impresses recruiters and engineers. The internship archive is the centrepiece. Aesthetic quality comes first, then interaction polish.

## Goals
- A memorable hero with the name as the visual identity. It is inspired by the reference image: heavy, playfully offset letters with the person in the middle.
- Every internship task is individually visible, filterable and opens in its own detail view.
- Content is edited in typed data files. Adding a task, a project or a skill never needs layout changes.
- Fast, accessible, responsive (desktop / laptop / tablet / mobile) and respects reduced motion.

## Non-goals (for now)
- No CMS and no backend. The contact section uses `mailto:` and external links.
- No real projects yet: the section ships as placeholder slots.

## Anti-goals
- Generic AI-portfolio look: gradients, glows, rounded cards everywhere.
- Any invented metric, outcome, link, screenshot or responsibility.
- Training presented as completed work.

## Approaches considered
1. **Next.js (App Router, static export) + TS + Tailwind + Framer Motion + GSAP/ScrollTrigger + Lenis** — chosen. It matches the requested stack, gives SEO metadata and ships as a static site on any host.
2. Vite + React SPA: lighter, but weaker SEO and metadata handling, and the user prefers Next.js.
3. Plain HTML/CSS/JS: fastest, but it is hard to keep the content data-driven and maintainable.

## Design system
- Colours: ivory `#F8F7F3` (bg), ink `#111111`, beige `#D9CDBA`. Accents are used sparingly: muted blue `#7C93B8`, dusty rose `#C9A3A0`, sage `#A7B49A`.
- Type: **Anton** (condensed display: headings and big numbers), **Archivo Black** (heavy hero letters), **Inter Tight** (body), **JetBrains Mono** (editorial labels/tags). Self-hosted via `next/font`.
- Layout: a 12-column asymmetric grid, generous whitespace, thin 1px ink rules, square corners by default.
- Motion: masked text reveals, scroll reveals, magnetic buttons, a custom cursor (pointer: fine only), image parallax, animated counters, Lenis smooth scroll. All are disabled under `prefers-reduced-motion`.

## Sections
1. **Nav**: minimal fixed top bar (name mark, section links, resume). Full-screen menu on mobile.
2. **Hero**: "PREETHIKA / MIRYALA" as huge tilted and offset letters. A photo slot (placeholder silhouette frame labelled PHOTO) overlaps both lines, with a beige "'26" beside the name. Corner labels: PORTFOLIO 2026, COMPUTER SCIENCE, SOFTWARE DEVELOPMENT / AI / AUTOMATION, HYDERABAD, INDIA. Intro line, plus EXPLORE MY WORK (scrolls to the internship) and DOWNLOAD RESUME (placeholder `/resume.pdf`, labelled as a placeholder until replaced). Scroll indicator and staggered entrance.
3. **About**: "A LITTLE ABOUT ME". A lanyard ID card holding the photo slot swings gently on hover. The supplied intro text, plus facts: B.Sc. CS · BITS Pilani – NxtWave of Innovation in Advanced Technologies · GPA 8.24 (animated number) · 2024–2027 · Hyderabad.
4. **Internship (centrepiece)**
   - Opening: QUIKLEE / Product Support Intern / Aug 2026 – Present, with the supplied intro quote.
   - Index: a huge outlined "JOURNEY" word with beige 01–05 numbers scattered over it, linking to COMPANY, PLATFORMS, TASKS, AUTOMATION, LEARNINGS. Each is a short sub-block: company card, platform strip (EasyEcom, FYND, Postman, Google Apps Script, Python), task archive, automation feature, training/learnings.
   - Archive (desktop): a sticky left rail with categories, task counts, an active indicator and a vertical progress bar. On the right, task entries in mixed formats: **feature** entries (large number, wide layout, media placeholder) for key tasks, and **compact** editorial rows for the rest. Filters: All Work, EasyEcom, FYND Integration, API & Testing, Automation, Dashboards, Technical Support, Training. Filtering animates the list.
   - Platforms block: horizontal scroll strip.
   - Detail view: clicking a task opens a side panel (a bottom sheet on mobile) with Objective, Problem / Requirement, My Contribution, Tools & Platforms, and Outcome. Outcome is shown only if a verified outcome is filled in the data; it is empty for all tasks now. A media placeholder sits where screenshots would go. Keyboard accessible (focus trap, Esc).
   - Mobile: the rail becomes a sticky horizontal chip bar with counts and a thin progress line. Entries are full-width.
   - Training (category G) is visually distinct: a beige background, the label "TRAINING & KNOWLEDGE ACQUIRED" and a note that these are learning activities, not delivered work. No detail panel claims a contribution.
5. **Skills**: groups exactly from the brief (Frontend, Backend, Database, Generative AI, Automation, Other). Interactive group list: hovering or selecting a group highlights its skills in a large typographic cloud, with Lucide/simple icons. No percentages.
6. **Projects — "SELECTED CREATIONS"**: tall vertical colour panels (blue / beige / sage / rose) with giant white numbers. Currently all are "Coming soon" slots driven by `data/projects.ts`. When a project has data, its panel opens a case study (overview, problem, features, stack, contribution, media, live and GitHub links; missing links are hidden).
7. **Education**: an editorial timeline (July 2024 → Aug 2027, "now" marker), BITS Pilani – NxtWave of Innovation in Advanced Technologies, B.Sc. CS, GPA 8.24.
8. **Certification**: ONLY AI ACADEMY — AI-ML, Oct–Nov 2026. Shown as a certificate-style frame with three learning areas.
9. **Contact**: "HAVE AN IDEA? / LET'S MAKE IT REAL." A large mailto email with a copy button, phone (`tel:`), location, and links to LinkedIn, GitHub, Medium and the existing website. Minimal footer.

## Internship content (display order, numbered sequentially)
- **A. EasyEcom Platform Operations (9)**: AWB Already Created Issue Resolution; User Creation and Management; Purchase Order Management; Inventory Management; Order Creation and Processing; Outbound Error Resolution; Already Scanned Order Issues; Brand-Moved Order Issues; **Hub & Lane Setup** (from resume).
- **B. FYND & EasyEcom Integration (5)**: Data Mismatch Investigation; Order Status Mismatch Analysis; Brand Configuration and Details; Brand Location Keys; Order Status Updates.
- **C. API Testing & Technical Analysis (3)**: API Testing Using Postman; Order Status Validation; Python-Based Postman Automation (also tagged Automation).
- **D. Automation (2, from resume)**: AWB-Based Shipment Tracking Sheet (Apps Script + FYND/EasyEcom APIs, automated retrieval, 30-minute refresh); Date-Range Sales Reporting Automation (Apps Script, formula application, data processing).
- **E. Dashboards & Reporting (4)**: Finance Dashboard Development; New Live Dashboard Updates; Fynd–EasyEcom Documentation; Meeting and Follow-up Reporting.
- **F. Technical Support & Operations (3)**: Printer Issue Follow-up; Account Creation Communication; Platform Issue Investigation.
- **G. Training & Knowledge Acquired (6)**: Fynd dashboard; EasyEcom platform; Order-status mismatch data; Scheduled trip workflow; Operational workflow understanding; Integration & order-processing knowledge.

Detail-panel fields are written only from the supplied descriptions and the resume. Fields with no information are omitted, not padded.

## Decisions from the user
- Photo will be supplied later: leave placeholder slots (hero + ID card).
- Resume will be supplied later: the button links to a placeholder.
- Projects will be supplied later: empty slots only (AI GitHub Assistant not shown yet).
- Add the resume's Apps Script tasks and Hub & Lane Setup.
- Skills: the brief's list only.
- Push to a new GitHub repository.

## Calls left to the builder
- Exact feature vs compact entry choice (proposed features: AWB Already Created, Data Mismatch, API Testing with Postman, Python-Based Postman Automation, AWB Tracking Sheet, Finance Dashboard).
- Icon choices, micro-copy for placeholders, exact spacing.
- Hosting: static export, so it can go to Vercel/Netlify later; deployment is not part of this task.
