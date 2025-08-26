# 📘 Руководство по проекту 

---

## 🧱 Технологический стек

* **Client:** React + Vite + TypeScript (SPA)
* **Server:** Express + TypeScript (REST API)
* **DB:** MongoDB (сиды через entrypoint-скрипты)
* **Prod Runtime:** Docker + Docker Compose, Nginx (SPA reverse proxy `/api → server`)

---

## 📂 Структура проекта

```
project-root/
├─ client/                     # фронтенд (Vite)
│  ├─ src/
│  ├─ public/
│  └─ docker/                  # Dockerfile, nginx.conf, .dockerignore
├─ server/                     # бэкенд (Express)
│  ├─ src/
│  └─ docker/                  # Dockerfile, .dockerignore
├─ init-mongo/                 # dev-сиды (без авторизации)
│  └─ 01-seed.js
├─ init-mongo-prod/            # prod-сиды и создание пользователя (с авторизацией)
│  ├─ 00-create-user.js.example
│  └─ 01-seed.js.example
├─ docker-compose.dev.yml      # локальная Mongo для разработки
├─ docker-compose.prod.yml     # прод-оркестрация (mongodb + server + client)
└─ package.json                # корневые скрипты-оркестраторы
```

---

## 🔑 Переменные окружения

* **Dev:** отдельный `.env` **не нужен**. Сервер использует дефолты из `server/src/config.ts`. Vite проксирует `/api → http://localhost:4000` (см. `client/vite.config.ts`).
* **Prod:** используйте шаблон `.env.production.example` (лежит в корне проекта). Скопируйте его в `.env.production` рядом с `docker-compose.prod.yml` и заполните реальными значениями (пароли, секреты, строка подключения и т.д.).

---

## 🍃 Сиды MongoDB

### Dev (`init-mongo/`)

* Файл: `01-seed.js` переключает на `app_dev` и вставляет тестовые данные.
* Подключается в `docker-compose.dev.yml` (монтирование в `/docker-entrypoint-initdb.d`).
* Срабатывает только при первом создании тома.

### Prod (`init-mongo-prod/`)

1. Скопируйте `.example` → без суффикса (`00-create-user.js`, `01-seed.js`).
2. Убедитесь, что логин/пароль из `00-create-user.js` совпадают со строкой в `.env.production` (`MONGODB_URL`).
3. Сиды выполняются один раз при первом старте с пустым томом.

---

## 🛠 Первый запуск (Dev)

1. Node 20.19.0: `nvm install && nvm use`
2. Зависимости: `npm run install:all`
3. Mongo: `npm run db:up` (достаточно один раз при первом запуске, затем контейнер можно останавливать/запускать через `db:down` и `db:up`)
4. Dev-режим: `npm run dev`

**URL:** Client → [http://localhost:5173](http://localhost:5173), API → [http://localhost:4000](http://localhost:4000) (`/api/*`).

---

## 🚢 Продакшен: развертывание на сервере

### Предусловия

* Установлены Docker, Docker Compose.
* Открыты порты 80/443.

### Шаги

1. Подготовьте сиды prod (`init-mongo-prod/00-create-user.js`, `01-seed.js`).
2. Создайте `.env.production` из `.env.production.example` и заполните значениями.
3. Соберите и поднимите стек:

   ```bash
   npm run docker:prod:build
   npm run docker:prod:up
   ```
4. Остановка: `npm run docker:prod:down`

### Логи и диагностика

```bash
npm run docker:prod:logs
docker compose -f docker-compose.prod.yml logs -f server
docker compose -f docker-compose.prod.yml logs -f mongodb
```

### Как это работает

* **Nginx** (контейнер client) обслуживает SPA и проксирует `/api` → `server:4000`.
* **Server** использует `.env.production` для строки подключения.
* **MongoDB** работает только во внутренней сети Docker.

---

## ⚡️ Полезные команды

### Работа с MongoDB (dev)

* `npm run db:up` — поднять MongoDB
* `npm run db:logs` — логи MongoDB
* `npm run db:shell` — зайти в `mongosh`
* `npm run db:down` — остановить контейнер
* `npm run db:re` — пересоздать (очистить том + выполнить сиды заново)

### Dev-режим

* `npm run dev` — клиент + сервер параллельно (нужен запущенный `db:up`)
* `npm run dev:client` — только клиент
* `npm run dev:server` — только сервер

### Prod-режим (Docker)

* `npm run docker:prod:build` — собрать образы
* `npm run docker:prod:up` — поднять весь стек (client+server+mongo)
* `npm run docker:prod:logs` — логи client/server
* `npm run docker:prod:down` — остановить прод
