# Kasper Kim — digital exhibition

A static, multi-page artist portfolio. The redesign keeps the original work images and project writing, and adds an editorial exhibition, responsive navigation, and a browser-based generative Art Lab.

## Run locally

Open `index.html` in a modern browser. No build step is required. For a local HTTP preview, run `python -m http.server 8765` from this folder and visit `http://localhost:8765/`.

All site links and assets use relative paths, so the folder can be published at `https://ginso02.github.io/kasper-kim/` without a Vite `base` setting. This project is plain HTML, CSS, and JavaScript, with no client-side router.

## GitHub Pages deployment

The independent `kasper-kim` repository publishes this site. Its `main` branch runs `.github/workflows/deploy.yml` on every push. The workflow uses Node 22 to run `npm run build` and `npm run check`, then uploads `dist` and deploys it to GitHub Pages. The build copies all HTML pages and their local assets into `dist` and adds `.nojekyll`. It does not need `npm install` because the legacy Bootstrap files used by some detail pages are included in `vendor`.

Before publishing, run `npm run build` and `npm run check` locally. In the GitHub repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source. Push to `main` and verify the workflow in the **Actions** tab. Keep the existing `Ginso02.github.io` blog repository separate.

## Interaction notes

- On desktop, scrolling through the selected works moves the artwork horizontally. On narrow screens and with reduced motion enabled, the works form a vertical list.
- Art Lab draws locally with Canvas 2D. Move a pointer or touch the canvas, change the controls, set a seed, and export a 1200 × 900 PNG.
- The Contact page displays `xxx` until a public contact address is provided. The original form and social URLs were placeholders without working destinations.

## Visual reference

The typographic hierarchy and restrained link feedback were informed by [We.Inc Components](https://we.inc/components). The site uses custom HTML, CSS, and JavaScript; no We.Inc component source was copied.
