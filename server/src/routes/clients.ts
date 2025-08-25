import { Router } from 'express';
import { ClientModel } from '../models/Client'; // Mongoose-модель клиента

// Создаём новый роутер Express
const router = Router();

/**
 * GET /api/clients
 * Возвращает список всех клиентов из базы.
 */
router.get('/', async (_req, res, next) => {
    try {
        // Забираем все документы из коллекции, lean() → обычные объекты без "тяжёлых" методов Mongoose
        const docs = await ClientModel.find().lean();

        // Преобразуем _id → id, чтобы фронт работал с привычным полем
        const items = docs.map(({ _id, ...rest }) => ({
            id: String(_id),
            ...rest,
        }));

        res.json({ items });
    } catch (e) {
        // Передаём ошибку в централизованный errorHandler
        next(e);
    }
});

/**
 * POST /api/clients
 * Добавляет нового клиента в базу.
 */
router.post('/', async (req, res, next) => {
    try {
        const { id, name, email } = req.body ?? {};

        // Простая валидация входных данных
        if (!id || !name || !email) {
            return res.status(400).json({ error: 'Поля id, name и email обязательны' });
        }

        // Создаём новый документ в коллекции
        await ClientModel.create({ _id: id, name, email });

        res.status(201).json({ ok: true });
    } catch (e: any) {
        // Обработка ошибки уникальности (duplicate key)
        // Код 11000 возвращает Mongo, если нарушен уникальный индекс (_id или email)
        if (e?.code === 11000) {
            return res.status(409).json({ error: 'Клиент с таким id или email уже существует' });
        }

        // Всё остальное отдаём централизованному обработчику ошибок
        next(e);
    }
});

export default router;
