# Preethika Miryala — Portfolio

Editorial portfolio built with Next.js (static export), TypeScript, Tailwind CSS, Framer Motion, GSAP and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # unit + component tests
npm run build    # static site in ./out
```

## Add your own assets
Drop these into `public/`:
- `photo.png` — your portrait. It replaces every photo placeholder (hero + ID card).
- `resume.pdf` — the Download Resume buttons point here.

## Editing content (no layout changes needed)
| What | File |
| --- | --- |
| Name, contact, social links, nav | `data/site.ts` |
| Internship tasks and categories | `data/internship.ts` |
| Projects (replace the "Coming soon" slots) | `data/projects.ts` |
| Skills | `data/skills.ts` |
| Education and certification | `data/education.ts` |

### Add or detail an internship task
Each task is one object in `data/internship.ts`. Besides `title`, `summary` and `tools`, you can add
`objective`, `problem`, `contribution`, `outcome` and `media` (a screenshot path in `public/`).
Empty fields are hidden. Only fill `outcome` with something real and verified. Set `featured: true` for a large layout.
Training items use `kind: "training"` and are shown separately as learning, never as delivered work.

### Add a project
Replace a "Coming soon" entry in `data/projects.ts` with real details (title, overview, problem, features, stack,
contribution, image, `liveUrl`, `githubUrl`). Missing links are simply not shown. Append more entries to add more panels.


## Redesign: the library

The site is now a single illustrated room (`components/library/`). Pull the cord to turn the light on, hover a book for a preview, click it to zoom in and open it.
Book content lives in `data/` (`internship.ts`, `projects.ts`, `about.ts`, `skills.ts`, `education.ts`) and is turned into pages by `data/shelf.ts`.
Add `public/photo.png` and `public/resume.pdf` when you have them.
