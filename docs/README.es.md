<div align="center">
  <img src="../apps/web/public/favicon.svg" width="104" height="104" alt="Logotipo de Glasscast">

  # Glasscast

  **El tiempo, bajo cristal.**

  Un cielo 3D en vivo, una interfaz esmerilada y una pequeña API tipada, en cuatro idiomas.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![Ejecutar en local](https://img.shields.io/badge/Ejecutar%20en%20local-make%20dev-5b6cff?style=for-the-badge)](#inicio-rápido)
  [![CI](https://github.com/d9911/weather-react/actions/workflows/ci.yml/badge.svg)](https://github.com/d9911/weather-react/actions/workflows/ci.yml)
  [![MIT](https://img.shields.io/badge/License-MIT-c9513e)](../LICENSE)

  ![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
  ![three.js](https://img.shields.io/badge/three.js-000000?logo=threedotjs&logoColor=white)
  ![Sass](https://img.shields.io/badge/SCSS%20modules-CC6699?logo=sass&logoColor=white)
  ![Express](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
  ![FSD](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7)

</div>

![Glasscast en el navegador, tema oscuro](images/desktop-en-dark.jpg)

<p align="center">
  <img src="images/phone-ru-light.jpg" width="220" alt="Ruso, tema claro en un teléfono">
  <img src="images/phone-ko-dark.jpg" width="220" alt="Coreano, tema oscuro en un teléfono">
</p>

## Qué incluye

| Tiempo | Tareas | Anime |
| --- | --- | --- |
| Cualquier ciudad: ahora, 24 horas y 7 días. | Una lista pequeña guardada en PostgreSQL. | Lo más popular de AniList, con búsqueda. |

- Un cielo 3D que sigue el pronóstico: sol o luna con estrellas, nubes de cristal, lluvia, nieve, niebla y rayos.
- El fondo cambia con el tiempo y la hora del día.
- Inglés, ruso, español y coreano. Fechas y horas en el formato del idioma elegido.
- Temas claro y oscuro, °C y °F, ciudades recientes. Todo se guarda en el navegador.
- Funciona en el móvil, con el teclado y con lector de pantalla.
- Se instala como aplicación (PWA) y muestra el último pronóstico sin conexión.

Sin claves de API: todas las fuentes de datos son abiertas.

<p align="center">
  <img src="images/desktop-ru-light.jpg" width="49%" alt="Tema claro en ruso">
  <img src="images/anime-ko.jpg" width="49%" alt="Página de anime en coreano">
</p>

## Inicio rápido

Necesitas Node.js 24 o posterior, Docker y `make`.

```bash
make install
make dev
```

Abre http://localhost:5173. `make dev` levanta PostgreSQL en Docker y ejecuta la API y la web con recarga en caliente.

Para ejecutar todo en contenedores, como en un servidor:

```bash
make up      # http://localhost:8080
make down
```

| Comando | Qué hace |
| --- | --- |
| `make dev` | PostgreSQL en Docker, API y web con recarga en caliente |
| `make up` / `make down` | Todo en Docker: nginx, API, PostgreSQL |
| `make check` | Tipos, ESLint, Prettier, reglas FSD y pruebas unitarias, como en CI |
| `make format` | Corrección automática con Prettier y ESLint |
| `make build` | Compilaciones de producción |
| `make deploy-vercel` | Publica la web en Vercel |
| `make purge` | Borra node_modules, compilaciones, contenedores e imágenes de Docker y el volumen de la base de datos |

`make` sin argumentos muestra la lista completa.

## API

La API hace de proxy de servicios abiertos, valida todo con zod y guarda las respuestas en caché.

| Endpoint | Fuente | Caché |
| --- | --- | --- |
| `GET /api/weather?lat&lon` | Pronóstico de [Open-Meteo](https://open-meteo.com) | 10 min |
| `GET /api/geo/search?q&lang` | Geocodificación de Open-Meteo | 24 h |
| `GET /api/anime?q&page` | [AniList](https://anilist.co) GraphQL | 30 min |
| `GET POST PATCH DELETE /api/todos` | PostgreSQL | no |
| `GET /api/health` | Comprobación de estado | no |

```bash
curl "localhost:3003/api/geo/search?q=madrid&lang=es"
curl "localhost:3003/api/weather?lat=40.42&lon=-3.70"
curl -X POST localhost:3003/api/todos -H 'content-type: application/json' -d '{"title":"Comprar un paraguas"}'
```

Una entrada incorrecta recibe un 400 con detalles. Un servicio externo lento o caído devuelve 502 a los 8 segundos; la petición nunca se queda colgada. Sin base de datos la API sigue funcionando; solo `/api/todos` responde 503.

## Perfiles de funciones

Una variable activa o desactiva funciones completas sin borrar código:

```bash
VITE_FEATURE_PROFILE=production    # por defecto
VITE_FEATURE_PROFILE=development   # en apps/web/.env.development
```

La tabla está en `apps/web/src/shared/config/features.ts`. En desarrollo, `/?sky=snow&night` muestra cualquier cielo.

## Despliegue

Las imágenes están listas para cualquier host de contenedores o Kubernetes. La imagen web es nginx: sirve la compilación y hace de proxy de `/api`. La API se ejecuta sin privilegios de root y tiene health check.

Para Vercel, define `VITE_API_URL` con la dirección pública de la API y ejecuta `make deploy-vercel`. Vercel solo aloja el front end.

## Desarrollo

| Código | Responsabilidad |
| --- | --- |
| `apps/web/src/app/` | Router, layout, proveedores, tokens de diseño |
| `apps/web/src/pages/` | Tiempo, tareas, anime, 404 |
| `apps/web/src/widgets/` | Cabecera, héroe 3D, pronósticos, detalles, tablero de tareas, cuadrícula de anime |
| `apps/web/src/features/` | Búsqueda de ciudad, ubicación, idioma, unidades, tema, acciones de tareas y anime |
| `apps/web/src/entities/` | Tiempo, ciudad, tarea, anime: tipos, consultas, UI pequeña |
| `apps/web/src/shared/` | Cliente HTTP, configuración, i18n, kit de UI, mixins SCSS |
| `apps/api/src/modules/` | Un router por recurso |
| `apps/api/src/lib/` | Caché, peticiones externas, errores, registro de peticiones |
| `deploy/` | Docker Compose para todo el stack |

La web sigue [Feature-Sliced Design](https://feature-sliced.design). Las importaciones solo bajan por las capas y llegan a otros slices a través de su `index.ts`. ESLint bloquea las importaciones profundas y [Steiger](https://github.com/feature-sliced/steiger) revisa la estructura.

Los estilos son módulos SCSS junto a sus componentes, sobre tokens y mixins compartidos. three.js se carga de forma diferida: la primera pantalla pesa unos 125 kB en gzip y la escena 3D llega después de los números.

Los cambios están en [CHANGELOG.md](CHANGELOG.md).

## Datos

Tiempo y geocodificación de [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Datos de anime de [AniList](https://anilist.co).

## Licencia

[MIT](../LICENSE) · Copyright © 2022–2026 d9911.
