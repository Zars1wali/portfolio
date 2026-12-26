# Umer Wali — portfolio

Personal site of Umer Wali, AI engineer. Built to be read in ten seconds by a recruiter and checked in ten minutes by an engineer.

## What is here

- **Home**: who, role, employer, stack, and four featured projects.
- **Work** (`/projects`): every project as one row; each case study opens with the problem, what was built, my part, and the result.
- **About**, **Résumé**, **Lab** (GitHub activity and build notes), **Contact**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, standalone output for Docker
npm run lint
```

Copy `.env.example` to `.env.local`. `GITHUB_TOKEN` is optional: without it the Lab page falls back to GitHub's public API.

## How it is organised

| Path | What it holds |
|---|---|
| `app/` | Routes (Next.js 16 App Router). Every page is prerendered. |
| `components/` | `site/` header and footer, `home/`, `project/` (case-study parts and the MDX vocabulary), `lab/`, `ui/`. |
| `content/projects/*.mdx` | One file per project. The frontmatter schema is documented in `lib/content.ts`. |
| `content/lab/*.mdx` | Build notes. |
| `lib/profile.ts` | Identity, experience, education and skills. Every page reads from it. |
| `app/globals.css` | Design tokens and component classes, on Tailwind CSS 4. |
| `infra/` | Dockerfile, compose files, Nginx config with the security headers. |

## Content rule

Nothing on the site is invented. A number on a project page carries one of three labels: **measured** (links to the file that backs it), **by design** (a parameter of the system), or **reported** (my own figure, with no public artefact). Entries in `lib/profile.ts` marked `CONFIRM` still need checking.
