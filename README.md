# MD. Samrat Hossen — Portfolio

Personal portfolio website for **MD. Samrat Hossen** (Full-Stack Software Engineer, WordPress/WooCommerce Plugin Developer & AI/ML Researcher), built with React 19, TypeScript, Tailwind CSS, and Vite.

**Live:** [https://samratemily.com/](https://samratemily.com/)

## Features

- **Multi-page SPA navigation** (`/`, `/portfolio`, `/portfolio/:slug`, `/plugins`, `/research`, `/about-me`, `/contact-me`) powered by a lightweight History API router (`router.ts`)
- **3 Theme Modes** — Dark, Light, and Reading modes persisted in `localStorage`
- **Projects & Case Studies** — Featured full-stack and e-commerce projects (Gari Becho, Nine IELTS, Journalist Portfolio, Afrin Laundry, LenDen, Real Estate CRM, Laundry POS, and weLabs/WooCommerce work) with preview screenshots, image galleries, and demo videos
- **Official WordPress.org Plugins** — Dedicated showcase for published plugins (*Mailkeep*, *Cachelume*, *PathGuard Redirects*) with banners, feature breakdowns, and direct downloads
- **Academic & Research Section** — IEEE SPICSCON 2026 accepted Deep Learning & Computer Vision publication, Comilla University CSE education with graduation ceremony lightbox, competitive programming achievements (1,500+ OJ problems solved), and academic references
- **AI Career Assistant** — Interactive assistant powered by the Google Gemini API (`POST /api/ask`) that answers questions about experience, projects, and skills without exposing API keys client-side
- **Resume & Certificate Downloads** — Direct PDF downloads for Resume and B.Sc. Certificate
- **Contact Form** — Integrated via Formspree

## Project Structure

```text
App.tsx                         Root layout, theme state, and route rendering
router.ts                       Lightweight client-side router
constants.ts                    Single source of truth for all portfolio content
types.ts                        Shared TypeScript interfaces
components/                     Section and UI components (Hero, Experience, Projects,
                                Plugins, Publications, Skills, Achievements, Navbar,
                                Footer, ContactForm, AiAssistant)
pages/                          Full-page views (Portfolio, ProjectDetail, Plugins,
                                Research, About, Contact)
services/geminiService.ts       Frontend client for the AI assistant (/api/ask)
server/ask-server.mjs           Node.js API server for VPS deployment of /api/ask
netlify/functions/ask.ts        Netlify Function alternative for /api/ask
public/assets/                  Resume, B.Sc. certificate, portraits, graduation photo,
                                plugin banners, and project previews/galleries
.github/workflows/deploy.yml    CI/CD pipeline: typecheck, build, and deploy to VPS
```

To update portfolio content (experience, projects, plugins, publications, skills, or education), edit `constants.ts`—both the UI and the AI assistant read from it.

## Setup

```bash
npm install
```

### Environment Variables

The Gemini API key is only read server-side (`server/ask-server.mjs` or `netlify/functions/ask.ts`). Never expose it in a `VITE_*` variable or commit `.env`.

| Variable | Where | Required |
| --- | --- | --- |
| `GEMINI_API_KEY` | VPS `.env` or Netlify Environment Variables | Yes (for AI assistant) |
| `GEMINI_MODEL` | Same place; defaults to `gemini-2.5-flash` | No |

## Development

```bash
npm run dev        # Start Vite dev server
npx netlify dev    # Run frontend + Netlify /api/ask function locally
```

## Scripts

```bash
npm run typecheck  # Strict TypeScript check (tsc --noEmit)
npm run build      # Typecheck + production bundle to dist/
npm run preview    # Preview the production build locally
```

## Deployment

- **Production VPS (`samratemily.com`):** Pushing to `develop` triggers `.github/workflows/deploy.yml`, which runs `npm ci && npm run build` in GitHub Actions, deploys to `/var/www/samratemily.com` over SSH, and smoke-tests `https://samratemily.com/` for HTTP `200`.
- **Netlify (optional):** `netlify.toml` is also configured to build with `npm run build`, publish `dist/`, and serve `netlify/functions/`.

## Tech Stack

- React 19 & TypeScript 5.8
- Tailwind CSS 3 & Vite 6
- Google Gemini API (`@google/genai`)
- Formspree (`@formspree/react`)
- GitHub Actions CI/CD
