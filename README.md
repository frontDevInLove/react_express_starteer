# 🚀 Первый запуск (dev)

1. Установи Node.js 20.19.0 через `nvm`:

   ```bash
   nvm install && nvm use
   ```

2. Установи зависимости отдельно клиента и сервера:

   ```bash
   # оба сервиса параллельно
   npm run install:all
   ```

   ```bash
   # или по отдельности
   npm run install:client
   npm run install:server
   ```

3. Подними MongoDB (один раз, дальше она будет жить в контейнере):

   ```bash
   npm run db:up
   ```

   * посмотреть логи: `npm run db:logs`
   * остановить: `npm run db:down`
   * пересоздать с чистой БД (сид выполнится заново): `npm run db:re`
   * войти в shell: `npm run db:shell`

4. Запусти dev-режим (клиент + сервер параллельно):

   ```bash
   npm run dev
   ```

   или по отдельности:

   ```bash
   npm run dev:client
   npm run dev:server
   ```

* Клиент: [http://localhost:5173](http://localhost:5173)
* Сервер: [http://localhost:4000](http://localhost:4000)

## 📂 Структура проекта

```
project-root/
├── client/        # React + Vite
│   ├── package.json
│   └── docker/
├── server/        # Express
│   ├── package.json
│   └── docker/
├── init-mongo/    # сиды для Mongo
├── docker-compose.dev.yml
├── docker-compose.prod.yml
└── package.json   # корневые скрипты-оркестраторы
```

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
