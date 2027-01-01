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

## Production deployment (Docker)

The repository ships a multi-stage `Dockerfile` for the domain `kzelman.pl`:

1. **Build stage** — installs dependencies with `npm ci` and runs `npm run build` on `node:24-alpine`.
2. **Runtime stage** — serves the static files from `dist/` with `nginx:stable-alpine`, using `nginx/default.conf` as its server configuration.

Nginx serves the SPA with an `index.html` fallback, gzip compression, cache headers (`index.html` is revalidated, hashed files in `/assets/` are cached for one year) and basic security headers. TLS is not terminated inside the container; terminate HTTPS in a reverse proxy in front of it.

Build and run with Docker Compose:

```bash
docker compose up -d --build
```

The container is published on the loopback interface only: `http://127.0.0.1:8080` by default. Override the host port with `APP_PORT`, for example:

```bash
APP_PORT=8081 docker compose up -d
```

Useful commands:

```bash
docker compose ps
docker compose logs -f web
docker compose down
```

On the production server, point the host reverse proxy for `kzelman.pl` and `www.kzelman.pl` to `http://127.0.0.1:8080` and terminate TLS there.

## Project structure

- `src/App.tsx` — React components and page layout.
- `src/content.ts` — English/Polish copy, project metadata and repository links.
- `src/styles.css` — responsive styling and color themes.
- `src/main.tsx` — React entry point.
- `Dockerfile` — multi-stage image build (Node.js build, Nginx runtime).
- `nginx/default.conf` — Nginx server configuration used inside the container.
- `docker-compose.yml` — Compose service definition.
- `.dockerignore` — files excluded from the Docker build context.

The language and theme selection persist locally when browser storage is available.

## Next steps

- Replace the typographic project covers with authentic screenshots.
- Add the verified LinkedIn URL and a preferred public contact method.
- Review copy and accessibility.
- Deploy the Docker image to the server and connect it to kzelman.pl.

The application has not been deployed yet.
