# ---------- Stage 1: build ----------
FROM node:20.19.0-alpine AS builder
WORKDIR /app

# ставим зависимости
COPY package*.json ./
RUN --mount=type=cache,id=npm-cache,target=/root/.npm npm ci --no-audit --no-fund

# копируем весь код
COPY . .

# собираем проект
RUN npm run build

# ---------- Stage 2: serve ----------
FROM nginx:1.27.2-alpine

# добавим конфиг nginx (SPA fallback на index.html)
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

# копируем только собранный фронт
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
