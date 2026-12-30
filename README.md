# Nako Portfolio

A responsive portfolio built with React, TypeScript, and Vite.

## Local development

```sh
npm ci
npm run dev
```

Create and preview a production build with:

```sh
npm run build
npm run preview
```

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site
and deploys `dist` whenever changes are pushed to `main`. The Vite base path is
configured for `https://nako2105.github.io/my-portofolio/`.

In the repository’s **Settings → Pages**, select **GitHub Actions** as the
build and deployment source.
