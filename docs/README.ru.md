<div align="center">
  <img src="../apps/web/public/favicon.svg" width="104" height="104" alt="Логотип Glasscast">

  # Glasscast

  **Погода под стеклом.**

  Живое 3D-небо, матовый интерфейс и небольшой типизированный API на четырёх языках.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![Запуск](https://img.shields.io/badge/%D0%97%D0%B0%D0%BF%D1%83%D1%81%D0%BA-make%20dev-5b6cff?style=for-the-badge)](#быстрый-старт)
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

![Glasscast в браузере, тёмная тема](images/desktop-en-dark.jpg)

<p align="center">
  <img src="images/phone-ru-light.jpg" width="220" alt="Русский язык, светлая тема на телефоне">
  <img src="images/phone-ko-dark.jpg" width="220" alt="Корейский язык, тёмная тема на телефоне">
</p>

## Что внутри

| Погода | Задачи | Аниме |
| --- | --- | --- |
| Любой город: сейчас, 24 часа и 7 дней. | Небольшой список в PostgreSQL. | Популярное с AniList и поиск. |

- 3D-небо по прогнозу: солнце или луна со звёздами, стеклянные облака, дождь, снег, туман и молнии.
- Фон меняет цвет вместе с погодой и временем суток.
- Английский, русский, испанский и корейский. Даты и время в формате выбранного языка.
- Светлая и тёмная темы, °C и °F, недавние города. Всё сохраняется в браузере.
- Работает на телефоне, с клавиатуры и со скринридером.
- Устанавливается как приложение (PWA) и показывает последний прогноз без сети.

Ключи API не нужны: все источники данных открытые.

<p align="center">
  <img src="images/desktop-ru-light.jpg" width="49%" alt="Светлая тема на русском">
  <img src="images/anime-ko.jpg" width="49%" alt="Страница аниме на корейском">
</p>

## Быстрый старт

Нужны Node.js 24 или новее, Docker и `make`.

```bash
make install
make dev
```

Откройте http://localhost:5173. `make dev` поднимает PostgreSQL в Docker и запускает API и веб-приложение с горячей перезагрузкой.

Весь стек в контейнерах, как на сервере:

```bash
make up      # http://localhost:8080
make down
```

| Команда | Что делает |
| --- | --- |
| `make dev` | PostgreSQL в Docker, API и веб с горячей перезагрузкой |
| `make up` / `make down` | Весь стек в Docker: nginx, API, PostgreSQL |
| `make check` | Типы, ESLint, Prettier, правила FSD и юнит-тесты, как в CI |
| `make format` | Автоисправление Prettier и ESLint |
| `make build` | Продакшен-сборки |
| `make deploy-vercel` | Публикация веб-приложения на Vercel |
| `make purge` | Удаляет node_modules, сборки, Docker-контейнеры, образы и том базы |

`make` без аргументов покажет полный список.

## API

API проксирует открытые сервисы, проверяет всё через zod и кэширует ответы.

| Эндпоинт | Источник | Кэш |
| --- | --- | --- |
| `GET /api/weather?lat&lon` | Прогноз [Open-Meteo](https://open-meteo.com) | 10 мин |
| `GET /api/geo/search?q&lang` | Геокодинг Open-Meteo | 24 ч |
| `GET /api/anime?q&page` | [AniList](https://anilist.co) GraphQL | 30 мин |
| `GET POST PATCH DELETE /api/todos` | PostgreSQL | нет |
| `GET /api/health` | Проверка здоровья | нет |

```bash
curl "localhost:3003/api/geo/search?q=москва&lang=ru"
curl "localhost:3003/api/weather?lat=55.75&lon=37.62"
curl -X POST localhost:3003/api/todos -H 'content-type: application/json' -d '{"title":"Купить зонт"}'
```

Неверный ввод получает 400 с подробностями. Медленный или упавший внешний сервис даёт 502 через 8 секунд, запрос не зависает. Без базы API тоже работает; только `/api/todos` отвечает 503.

## Профили функций

Одна переменная включает и выключает целые функции, код при этом не удаляется:

```bash
VITE_FEATURE_PROFILE=production    # по умолчанию
VITE_FEATURE_PROFILE=development   # задано в apps/web/.env.development
```

Таблица лежит в `apps/web/src/shared/config/features.ts`. В разработке `/?sky=snow&night` показывает любое небо.

## Деплой

Образы готовы для любого хостинга контейнеров или Kubernetes. Веб-образ — nginx, который отдаёт сборку и проксирует `/api`. API работает от непривилегированного пользователя и имеет health check.

Для Vercel задайте `VITE_API_URL` с публичным адресом API и выполните `make deploy-vercel`. Vercel размещает только фронтенд.

## Разработка

| Код | Ответственность |
| --- | --- |
| `apps/web/src/app/` | Роутер, layout, провайдеры, дизайн-токены |
| `apps/web/src/pages/` | Погода, задачи, аниме, 404 |
| `apps/web/src/widgets/` | Шапка, 3D-герой, прогнозы, детали, доска задач, сетка аниме |
| `apps/web/src/features/` | Поиск города, геолокация, язык, единицы, тема, действия с задачами и аниме |
| `apps/web/src/entities/` | Погода, город, задача, аниме: типы, запросы, мелкий UI |
| `apps/web/src/shared/` | HTTP-клиент, конфиг, i18n, UI-кит, SCSS-миксины |
| `apps/api/src/modules/` | Роутер на каждый ресурс |
| `apps/api/src/lib/` | Кэш, запросы к внешним API, ошибки, лог запросов |
| `deploy/` | Docker Compose для всего стека |

Веб-приложение построено по [Feature-Sliced Design](https://feature-sliced.design). Импорты идут только вниз по слоям, а другие слайсы доступны только через их `index.ts`. ESLint запрещает глубокие импорты, [Steiger](https://github.com/feature-sliced/steiger) проверяет структуру.

Стили — SCSS-модули рядом с компонентами, на общих токенах и миксинах. three.js загружается лениво: первый экран весит около 125 кБ в gzip, а 3D-сцена появляется после цифр.

Изменения перечислены в [CHANGELOG.md](CHANGELOG.md).

## Данные

Погода и геокодинг — [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Данные об аниме — [AniList](https://anilist.co).

## Лицензия

[MIT](../LICENSE) · Copyright © 2022–2026 d9911.
