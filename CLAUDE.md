# CLAUDE.md

Guidance for Claude Code (and anyone else) working in this repository.

## Overview

`healjp` is Joshua Pardo's personal portfolio site — a Vue 3 single-page application with real routed pages (not a single-page scroll). It showcases projects, background/skills, and a contact form.

## Tech stack

- **Vue 3.5** — `<script setup lang="ts">` everywhere, Composition API
- **Vite 8** — dev server and build, with `vite-plugin-vue-devtools`
- **TypeScript** — strict-ish config via `@vue/tsconfig`, checked with `vue-tsc`
- **vue-router 5** — multi-route, lazy-loaded views
- **Pinia 4** — setup-style stores
- **Tailwind CSS v4** (`tailwindcss` + `@tailwindcss/vite`) — CSS-first config, no JS config file
- **daisyUI v5** — component classes + custom theme, loaded as a Tailwind plugin
- **@lucide/vue** — icon set. Note: `lucide-vue-next` is deprecated; this project uses the successor package `@lucide/vue`. Lucide no longer ships brand/logo icons (no `Github`, `Linkedin`, etc.) — use generic equivalents (`FolderGit2`, `Link`, ...) paired with text labels instead.
- **Playwright** — e2e tests in `e2e/`

## Commands

```sh
npm run dev          # start dev server (Vite)
npm run build        # type-check + production build (runs both in parallel via npm-run-all2)
npm run build-only   # production build only, skips type-check
npm run preview      # serve the production build locally
npm run type-check   # vue-tsc --build
npm run test:e2e     # playwright test (spins up its own dev/preview server per playwright.config.ts)
```

## Project structure

```
src/
  assets/main.css       # Tailwind + daisyUI entry point — all styling config lives here
  components/
    AppNavbar.vue        # top nav, responsive dropdown on mobile
    AppFooter.vue         # social links + copyright
    ProjectCard.vue       # project summary card used on ProjectsView
  views/                 # one file per route, "*View.vue" naming
    HomeView.vue
    ProjectsView.vue
    ProjectDetailView.vue
    AboutView.vue
    ContactView.vue
    NotFoundView.vue
  router/index.ts         # all routes defined here; only Home is eagerly imported
  stores/projects.ts      # Pinia store: project list, tag filter, lookup by slug
  types/portfolio.ts      # Project interface — shared content shape
public/
  assets/img/projects/    # real project screenshots, one folder per project
e2e/
  vue.spec.ts            # smoke test against the Home hero heading
```

## Content & assets

Real project copy and screenshots live in **[PROJECTS.md](PROJECTS.md)** — treat it as the source of truth when populating `src/stores/projects.ts` or building out `ProjectDetailView`. It has, per project: live URL, type, description, tags, and (where captured) a table mapping each screenshot to a title/badge/description. This content originated in a sibling project, `heal`, an earlier iteration of this same portfolio.

Screenshots are stored under `public/assets/img/projects/<project>/<screen>.jpg`. Because they live in `public/` (not `src/assets/`), Vite serves them as static files at the site root — reference them as a **plain absolute URL string** (`/assets/img/projects/alberto/dashboard.jpg`), **not** as a module import and **not** via the `@/` alias. `PROJECTS.md` has the full path list.

## Styling rules — read this before touching any CSS

Tailwind v4 is **CSS-first**. All configuration — theme registration, plugins — lives in [src/assets/main.css](src/assets/main.css). There is intentionally **no** `tailwind.config.js` and **no** `postcss.config.js`. Do not create either; do not run `npx tailwindcss init`. If you need to extend the theme, do it with `@theme` or another `@plugin "daisyui/theme" { ... }` block in that same file.

**The active daisyUI theme is named `"light"` but uses a dark color palette (`color-scheme: "dark"`, near-black `base-100`).** This is deliberate — it's the exact theme block the project owner supplied. Do not rename it to `"dark"` or "fix" the mismatch. It has `default: true`, so it applies automatically with no `data-theme` attribute anywhere in the app — don't add one.

Component styling rules:
- Use daisyUI component classes first (`btn`, `card`, `navbar`, `badge`, `footer`, `hero`, `timeline`, `fieldset`, `alert`) and drop to Tailwind utilities only for layout/spacing (`flex`, `gap-*`, `max-w-*`, `mx-auto`).
- Use daisyUI's **semantic** color utilities (`bg-base-100`, `bg-base-200`, `text-base-content`, `text-primary`, `btn-primary`, `badge-secondary`, etc.) — **never** raw Tailwind palette colors like `bg-gray-900` or `text-slate-400`. Raw palette colors bypass the theme and will look wrong if the theme values ever change.
- Avoid `<style scoped>` blocks. If a utility class can express it, use the utility.

## Conventions

- `<script setup lang="ts">` in every `.vue` file.
- Import from `src/` via the `@/` alias (e.g. `@/components/ProjectCard.vue`), configured in both `vite.config.ts` and `tsconfig.app.json`.
- Components: PascalCase filenames. Routed page components live in `views/` and are suffixed `*View.vue`; everything else lives in `components/`.
- Pinia stores use the setup-style (`defineStore('name', () => { ... return {...} })`), matching the existing `projects` store — not the options-style API.
- Portfolio content (projects, skills, etc.) is typed and kept in `src/types/portfolio.ts` + the relevant Pinia store, not hardcoded inline in view templates, so it's easy to extend without touching markup.
- Routes are lazy-loaded (`() => import(...)`) except `HomeView`, which is eager since it's the landing page.

## Roadmap / what's next

- [ ] Replace the single placeholder project in `src/stores/projects.ts` with the six real projects documented in [PROJECTS.md](PROJECTS.md) (content is ready — this is a wiring task, not research); extend `Project` in `src/types/portfolio.ts` with a `screenshots` field and render them on `ProjectDetailView`
- [ ] Add a resume PDF to `public/` and link it from `AboutView` / `AppNavbar`
- [ ] Wire the Contact form to a real backend or email service (currently just flips a local `submitted` flag, no request is sent)
- [ ] Add page-level SEO meta tags and an Open Graph image per route
- [ ] Pick and configure a deploy target (e.g. Netlify/Vercel/GitHub Pages) and add the corresponding config
- [ ] Add Playwright coverage for `/projects`, `/projects/:slug`, `/about`, `/contact`, and the 404 route (currently only `/` is covered)
- [ ] Replace placeholder social links (LinkedIn URL, GitHub org) in `AppFooter.vue` with real ones if they change
