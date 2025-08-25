import express from 'express';
import cors from 'cors';
import { httpLogger } from './middlewares/logger';
import { errorHandler } from './middlewares/error';
import { buildRoutes } from './routes';
import { config } from './config';

export const app = express();

app.set('trust proxy', 1);

// Отключаем ETag, чтобы браузер не возвращал 304 Not Modified для API и SPA
// Это гарантирует, что клиент всегда получает свежие данные
app.disable('etag');

// Настраиваем CORS (разрешаем запросы с фронтенда)
// Значение берётся из переменной окружения config.corsOrigin
app.use(cors({ origin: config.corsOrigin }));

// Включаем парсинг JSON в теле запросов (req.body)
app.use(express.json());

// Подключаем кастомный логгер HTTP-запросов (выводит метод, URL, статус, время выполнения)
app.use(httpLogger);

// Подключаем все API-маршруты под префиксом /api
// Внутри buildRoutes подключены клиенты (/api/clients) и healthcheck (/api/healthz)
app.use('/api', buildRoutes());

// Централизованный обработчик ошибок
// Ловит исключения из маршрутов/ middleware и отправляет единый JSON-ответ
app.use(errorHandler);
