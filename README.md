# specktreon.github.io

Personal site of Ridha Lezzar. Static pages built with [Astro](https://astro.build), in English (`/`) and French (`/fr/`).

## Run

```powershell
pnpm install
pnpm dev       # development server, http://localhost:4321
pnpm build     # static output in dist/
pnpm preview   # serves dist/
pnpm run check # type check
```

## Edit

| What | Where |
| --- | --- |
| Projects and side projects | `src/data/projects.ts` |
| All other text, in both languages | `src/data/i18n.ts` |
| CV files | `public/cv/` (keep the same names), plus `public/cv.pdf`, a copy of the English CV for old links |
| Colours, layout | `src/styles/global.css` |
| Small figure on each project card | `src/components/ProjectVisual.astro` |

The graph in the hero is built from the `graph` list of each project, so a new project appears in it by itself.
A filter button appears as soon as one project uses its tag.

## Deploy

Every push to `main` publishes the site through `.github/workflows/deploy.yml` (GitHub Pages, free).

## Credits

Fonts: Bricolage Grotesque and Hanken Grotesk (SIL OFL), self-hosted. Icons: Lucide (ISC).
Cell images: BloodMNIST, from MedMNIST v2 (CC BY 4.0).
