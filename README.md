# mathiaslefrancois.fr

My personal portfolio, live at [mathiaslefrancois.fr](https://mathiaslefrancois.fr).

Before showing anything, the site asks who you are, and rearranges itself around the answer:

| Door | For | What it shows |
|---|---|---|
| Recruiter | Companies | The short version: projects, skills, education, CVs |
| Developer | Developers | The long version: technical choices, what was dropped and why |
| Curious | Everyone else | The story behind the code, in order |

Choosing a door only changes the order and the depth, never the facts.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router), exported as a static site
- React 19, TypeScript in strict mode
- Tailwind CSS 4
- [Shiki](https://shiki.style) to highlight code excerpts at build time
- IBM Plex Sans and Plex Mono through Fontsource
- Lucide icons, Tabler for the GitHub and LinkedIn logos
- [Umami](https://umami.is) for cookie-free analytics

No UI or animation library: the animations use CSS for states and the Web Animations API for sequences.

## How it is built

- **Data-driven.** Every text, in French and English, lives in one typed file, `src/shared/data/siteContent.ts`. Components hold no translated strings.
- **Bilingual by hand.** No i18n library: each text is a `{ fr, en }` pair. The language is the saved choice, else the browser's, else English.
- **One address per door.** `/recruiter`, `/dev` and `/curious` are prerendered, so search engines read each door's content. Moving between doors only changes the address, without reloading, so the transitions play and Back returns to the previous door.
- **Organised by feature.** `src/features/` has one folder per feature (gate, header, hero, projects, rail…); a feature never imports another. What two features share lives in `src/shared/`. `src/app/` assembles a door's view.
- **Accessible.** Visible focus, full keyboard use, `prefers-reduced-motion` respected, native `<dialog>` for the project drawer.

## Run it

```bash
npm ci
npm run dev
```

```bash
npm run lint
npm run build
```

The build writes a static site to `out/`.

## Deployment

Every push to `main` runs `.github/workflows/nextjs.yml`: lint, a check that no placeholder text is left in the data, build, then deployment to GitHub Pages under the custom domain.
