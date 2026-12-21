# Changelog

## 2.0.1

- `make clean-docker` and `make purge`: remove containers, images and the database volume along with node_modules and builds.

## 2.0.0

- Rewrote the project: `apps/api` (Express 5, TypeScript, zod, PostgreSQL) and `apps/web` (React 19, Vite, Feature-Sliced Design).
- Replaced OpenWeather and RapidAPI, which needed keys, with Open-Meteo and AniList.
- Added a 3D sky with three.js that follows the forecast.
- Added four languages: English, Russian, Spanish, Korean.
- Added light and dark themes, °C and °F, recent cities.
- Moved styles to SCSS modules with shared tokens and mixins.
- Added ESLint with FSD layer rules, import order and Prettier; Steiger for the FSD layout.
- Added Docker Compose for PostgreSQL, the API and nginx; a root Makefile; CI on Node.js 26.
- API: in-memory cache, 8 s upstream timeout, request log, graceful shutdown.
- PWA: web manifest, app icons, offline cache and an install button.
- Accessibility: one h1 per page, page titles, labelled weather icons, hidden text for screen readers, toggle buttons with aria-pressed.

## 1.0.0 (2022)

- Create React App client with an Express and Sequelize server.
