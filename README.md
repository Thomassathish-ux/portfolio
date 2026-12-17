# Thomas Sathish Portfolio

Portfolio website built with TanStack Start, React, TypeScript, and Tailwind CSS.

## Local development

Use Node.js 22 or newer:

```sh
npm ci
npm run dev
```

## GitHub Pages deployment

The GitHub Actions workflow builds and prerenders the site for `/portfolio/` and
deploys `.output/public` when changes are pushed to `main` or
`New-Portfolio-2027-v1`.

In repository settings, set **Pages > Build and deployment > Source** to
**GitHub Actions**. The workflow publishes the home page and static routes.
