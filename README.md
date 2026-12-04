# Community Learning Resource

A white-label, competency-based learning platform for community leaders, volunteers and organisers. Learners take short self-paced courses, track their progress, build a competency profile and earn certificates — in six Indian languages.

**Live:** https://community-learning-resource.netlify.app

Designed and built by [Futurelab Studios](https://futurelabstudios.com).

## What's inside

- **21 courses** on leadership and management for community leaders — 8 foundation courses and 13 electives. Each follows the same path: objective → competency → pre-test → video → post-test → reading → certificate.
- **11 competencies** across leadership and management skills, unlocked as linked courses are completed.
- **Six languages** — English, Hindi, Gujarati, Odia, Assamese and Telugu.
- **Learner dashboard** — progress, learning hours, score improvement, highlights, badges and suggested next courses.
- **Certificates** drawn in the browser with the learner's name, downloadable as PNG.
- **Leaderboards, training calendar and settings**, plus a public landing page.

## White-labelling

Everything brand-specific lives in a few places:

| What | Where |
| --- | --- |
| Platform name, tagline, footer text | `src/learning/lib/branding.js` |
| Logo mark and favicon | `public/brand/clr-mark.svg`, `public/favicon.svg` |
| Colours, radii, type | `src/index.css` (`:root` and `.dark` tokens) |
| Certificate design | `src/learning/lib/certificateImage.js` |
| Page title and meta tags | `index.html` |

The default theme uses the Futurelab "Afterhours" palette: a Silver canvas, White work areas, flat Rose / Mint / Sky / Lilac / Gold accents with Ink text, Space Grotesk headlines and Inter body text.

## Tech stack

- React 19 + React Router 7
- Vite 8 + Tailwind CSS 4
- Recharts for analytics
- Optional Supabase backend (`supabase/migrations/`)
- Netlify hosting (`netlify.toml`)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm test         # node test suite
npm run lint
```

### Modes

- **Demo mode (default).** With no environment variables, the app skips sign-in, unlocks every course and keeps learner progress in the browser's `localStorage`. This is how the public deployment runs.
- **Production mode.** Set `VITE_DEMO_MODE=false` and point `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` at your own Supabase project to turn on sign-up, sign-in and sequential course locks. Apply the SQL in `supabase/migrations/` first. Only ever use a **publishable** key in `VITE_` variables — they are bundled into the public JavaScript.

See `.env.example` for all options.

## Project structure

```
src/
  learning/
    LearningApp.jsx     Routes and auth guards
    components/         App shell, auth layout, assessment player, UI primitives
    context/            LearnerContext (profile, language, progress, badges)
    data/               Courses, competencies, badges, translations, demo cohort
    lib/                Branding, i18n, certificates, Supabase client
    pages/              Landing, Dashboard, Courses, Course detail, Certificates, …
public/
  brand/                Logo mark and builder credit
  course-assets/        Course thumbnails, readings and podcasts
  course-content/       Per-language course content (JSON)
supabase/migrations/    Optional Postgres schema
tests/                  Node test suite
```

## Licence

Course content and code are shared for community use. Please keep the "Built by Futurelab Studios" credit when you deploy your own copy.
