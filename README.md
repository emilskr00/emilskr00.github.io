# Portfolio

My HCI portfolio, built with [Astro](https://astro.build) and published to GitHub Pages.

## Run it locally

```sh
npm install      # first time only
npm run dev      # opens http://localhost:4321 and updates live as you edit
```

## Everyday updates

| I want to…                         | Edit                                             |
| ---------------------------------- | ------------------------------------------------ |
| Add a project                      | Copy `src/content/projects/_TEMPLATE.md` (see below) |
| Update the "Now" section           | `src/site.config.ts` → `now`                      |
| Add GitHub / LinkedIn links        | `src/site.config.ts` → `links`                    |
| Change education, skills, languages| `src/pages/about.astro` (lists at the top)        |
| Change the home page text          | `src/pages/index.astro`                           |
| Change colours or fonts            | `src/styles/global.css` (`:root` variables)       |

### Adding a project

1. Copy `src/content/projects/_TEMPLATE.md` to e.g. `src/content/projects/pepper-storyteller.md`.
   The file name becomes the URL: `/projects/pepper-storyteller/`.
2. Put images in `src/assets/projects/pepper-storyteller/` and reference them with relative paths.
   Astro resizes and compresses them automatically.
3. Write the case study. While `draft: true`, it shows up only in `npm run dev`.
4. Set `draft: false`, commit and push. The site redeploys in about a minute.

Once a project is published, the "coming soon" card disappears by itself.

## Publishing

Every push to `main` builds and deploys the site via `.github/workflows/deploy.yml`.

One-time setup:
1. Create a GitHub repository named **`emilskr00.github.io`** (this exact name gives the URL
   `https://emilskr00.github.io`). If you choose another name, set `base: '/<repo-name>'` in `astro.config.mjs`.
2. Push this folder to it.
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Notes

- Fonts are self-hosted (via Fontsource), not loaded from Google, which avoids the GDPR issues
  German courts have raised over embedding Google Fonts.
- Keep personal details (home address, phone number) off the site. It's public and gets archived.
