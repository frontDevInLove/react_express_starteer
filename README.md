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
   
   ``` bash
   # или по отдельности
   npm run install:client
   npm run install:server
   ```

3. Запусти dev-режим:

   ```bash
   # оба сервиса параллельно
   npm run dev
    ``` 

   ``` bash
   # или по отдельности
   npm run dev:client
   npm run dev:server
   ```

- Клиент: [http://localhost:5173](http://localhost:5173)
- Сервер: [http://localhost:4000](http://localhost:4000)


## 📂 Структура проекта

```
project-root/
├── client/        # React + Vite
│   ├── package.json
│   └── docker/
├── server/        # Express
│   ├── package.json
│   └── docker/
├── docker-compose.prod.yml
└── package.json   # скрипты-оркестраторы
```

---
