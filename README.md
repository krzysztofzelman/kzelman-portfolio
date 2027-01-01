# kzelman.pl — Personal Portfolio

A minimal bilingual portfolio for Krzysztof Zelman, built with React, TypeScript and Vite. Its design combines a centered modern hero, editorial typography and violet accents.

## Run locally

Requires Node.js 20.19+ or 22.12+ (Node.js 24 LTS recommended).

```bash
npm ci
npm run dev
```

Open the URL printed by Vite (typically http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The deployable static files are generated in `dist/`. The application has no backend, database or API keys. Do not expose the Vite development server publicly.

## Project structure

- `src/App.tsx` — React components and page layout.
- `src/content.ts` — English/Polish copy, project metadata and repository links.
- `src/styles.css` — responsive styling and color themes.
- `src/main.tsx` — React entry point.

The language and theme selection persist locally when browser storage is available.

## Next steps

- Replace the typographic project covers with authentic screenshots.
- Add the verified LinkedIn URL and a preferred public contact method.
- Review copy and accessibility.
- Create a GitHub repository and configure deployment to kzelman.pl.

The application has not been deployed.
