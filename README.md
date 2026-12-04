# Ridha Lezzar — portfolio

One-page static portfolio built with [Astro](https://astro.build). Design reference: `../handoff/design_handoff_portfolio/`.

## Run

```powershell
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
```

## Edit content

All text, projects, education, toolkit and hobbies live in `src/data/site.ts`.

## Photos

Drop files into `public/images/`. Until a file exists, a striped placeholder shows.

| File | Where |
| --- | --- |
| `avatar.jpg` | Hero circle (square crop) |
| `polaroid-1.jpg`, `polaroid-2.jpg` | About section polaroids (square crop) |
| `tilevania.png`, `laser-defender.png`, `car-delivery.png` | Game dev project cards (16:10) |
| `../og.png` (i.e. `public/og.png`) | Social preview image, 1200×630 |

## Contact form

Free [Formspree](https://formspree.io) plan (50 messages/month). Create a form, copy its ID (`https://formspree.io/f/<ID>`) and set
`PUBLIC_FORMSPREE_ID` in `.env` (local) or as a repository variable (CI). Without an ID, the form opens the visitor's
email app (`mailto:`). A `_gotcha` honeypot field filters bots.

## Deploy (GitHub Pages, free)

1. Push this folder to a GitHub repo, branch `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Settings → Secrets and variables → Actions → Variables:
   - `SITE_URL` = `https://specktreon.github.io`
   - `BASE_PATH` = `/` for a repo named `specktreon.github.io`, else `/<repo-name>`
   - `PUBLIC_FORMSPREE_ID` = your form ID (optional)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

## Open TODOs

- Real repo URLs for Voyageo and Tilevania (`src/data/site.ts`, marked `TODO`).
- Social preview image `public/og.png`.

## Deviations from the handoff

- Secondary text at 50–55% opacity was raised to 62% to meet WCAG AA 4.5:1 contrast.
- Form fields have visually hidden `<label>`s for screen readers.
