#############################
# Stage 1: builder (сборка)
#############################
FROM node:20.19.0-alpine AS builder
WORKDIR /app

# 1) deps -> кэшируется
COPY package*.json ./
RUN --mount=type=cache,id=npm-cache,target=/root/.npm npm ci --no-audit --no-fund

# 2) код + билд
COPY . .
RUN npm run build

# 3) оставить только прод-зависимости
RUN npm prune --omit=dev


################################
# Stage 2: runtime (запуск)
################################
FROM node:20.19.0-alpine
ENV NODE_ENV=production
WORKDIR /app

# нужен package.json для npm-скрипта start
COPY --from=builder /app/package.json ./

# готовый билд и прод-зависимости
COPY --from=builder /app/dist         ./dist
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 4000
CMD ["npm", "run", "start"]
