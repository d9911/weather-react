<div align="center">
  <img src="apps/web/public/favicon.svg" width="104" height="104" alt="Glasscast logo">

  # Glasscast

  **The weather, under glass.**

  A live 3D sky, a frosted interface and a small typed API, in four languages.

  [English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md) · [한국어](docs/README.ko.md)

  [![Run locally](https://img.shields.io/badge/Run%20locally-make%20dev-5b6cff?style=for-the-badge)](#quick-start)
  [![CI](https://github.com/d9911/weather-react/actions/workflows/ci.yml/badge.svg)](https://github.com/d9911/weather-react/actions/workflows/ci.yml)
  [![MIT](https://img.shields.io/badge/License-MIT-c9513e)](LICENSE)

  ![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
  ![three.js](https://img.shields.io/badge/three.js-000000?logo=threedotjs&logoColor=white)
  ![Sass](https://img.shields.io/badge/SCSS%20modules-CC6699?logo=sass&logoColor=white)
  ![Express](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
  ![FSD](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7)

</div>

![Glasscast in the desktop browser, dark theme](docs/images/desktop-en-dark.jpg)

<p align="center">
  <img src="docs/images/phone-ru-light.jpg" width="220" alt="Russian light theme on a phone">
  <img src="docs/images/phone-ko-dark.jpg" width="220" alt="Korean dark theme on a phone">
</p>

## What you get

| Weather | Todos | Anime |
| --- | --- | --- |
| Any city: now, the next 24 hours and 7 days. | A small list stored in PostgreSQL. | Trending titles from AniList, with search. |

- A 3D sky that matches the forecast: sun or moon and stars, glass clouds, rain, snow, fog and lightning.
- The background shifts with the weather and the time of day.
- English, Russian, Spanish and Korean. Dates and times follow the chosen language.
- Light and dark themes, °C and °F, recent cities. Everything is saved in the browser.
- Works on phones, with the keyboard and with a screen reader.
- Installs as an app (PWA) and shows the last forecast offline.

No API keys: every data source is open.

<p align="center">
  <img src="docs/images/desktop-ru-light.jpg" width="49%" alt="Light theme in Russian">
  <img src="docs/images/anime-ko.jpg" width="49%" alt="Anime page in Korean">
</p>

## Quick start

You need Node.js 24 or newer, Docker and `make`.

```bash
make install
make dev
```

Open http://localhost:5173. `make dev` starts PostgreSQL in Docker and runs the API and the web app with hot reload.

To run the whole stack in containers, as it would run on a server:

```bash
make up      # http://localhost:8080
make down
```

| Command | What it does |
| --- | --- |
| `make dev` | PostgreSQL in Docker, API and web with hot reload |
| `make up` / `make down` | Full stack in Docker: nginx, API, PostgreSQL |
| `make check` | Types, ESLint, Prettier, FSD rules and unit tests, like CI |
| `make format` | Prettier and ESLint autofix |
| `make build` | Production builds |
| `make deploy-vercel` | Publish the web app to Vercel |
| `make purge` | Remove node_modules, builds, Docker containers, images and the database volume |

Run `make` for the full list.

## API

The API proxies open services, validates everything with zod and caches the answers.

| Endpoint | Source | Cache |
| --- | --- | --- |
| `GET /api/weather?lat&lon` | [Open-Meteo](https://open-meteo.com) forecast | 10 min |
| `GET /api/geo/search?q&lang` | Open-Meteo geocoding | 24 h |
| `GET /api/anime?q&page` | [AniList](https://anilist.co) GraphQL | 30 min |
| `GET POST PATCH DELETE /api/todos` | PostgreSQL | none |
| `GET /api/health` | Health check | none |

```bash
curl "localhost:3003/api/geo/search?q=seoul&lang=en"
curl "localhost:3003/api/weather?lat=37.57&lon=126.98"
curl -X POST localhost:3003/api/todos -H 'content-type: application/json' -d '{"title":"Buy an umbrella"}'
```

Bad input gets a 400 with details. A slow or broken upstream gets a 502 after 8 seconds, never a hanging request. Without a database the API still runs; only `/api/todos` answers 503.

## Feature profiles

One variable switches whole features on or off without deleting code:

```bash
VITE_FEATURE_PROFILE=production    # default
VITE_FEATURE_PROFILE=development   # set in apps/web/.env.development
```

The table lives in `apps/web/src/shared/config/features.ts`. In development, `/?sky=snow&night` previews any sky.

## Deploy

The images are ready for any container host or Kubernetes. The web image is nginx serving the build and proxying `/api`. The API image runs as a non-root user and has a health check.

For Vercel, set `VITE_API_URL` to a public API address and run `make deploy-vercel`. Vercel hosts only the front end.

## Develop

| Code | Responsibility |
| --- | --- |
| `apps/web/src/app/` | Router, layout, providers, design tokens |
| `apps/web/src/pages/` | Weather, todos, anime, not found |
| `apps/web/src/widgets/` | Header, 3D hero, forecasts, details, todo board, anime grid |
| `apps/web/src/features/` | City search, location, language, units, theme, todo and anime actions |
| `apps/web/src/entities/` | Weather, city, todo, anime: types, queries, small UI |
| `apps/web/src/shared/` | HTTP client, config, i18n, UI kit, SCSS mixins |
| `apps/api/src/modules/` | One router per resource |
| `apps/api/src/lib/` | Cache, upstream fetch, errors, request log |
| `deploy/` | Docker Compose for the full stack |

The web app follows [Feature-Sliced Design](https://feature-sliced.design). Imports go only down the layers and reach other slices through their `index.ts`. ESLint blocks deep imports, and [Steiger](https://github.com/feature-sliced/steiger) checks the layout.

Styles are SCSS modules next to their components, built on shared tokens and mixins. three.js loads lazily: the first screen is about 125 kB gzipped, and the 3D scene arrives after the numbers.

Changes are listed in [docs/CHANGELOG.md](docs/CHANGELOG.md).

## Data

Weather and geocoding by [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Anime data by [AniList](https://anilist.co).

## License

[MIT](LICENSE) · Copyright © 2022–2026 d9911.
