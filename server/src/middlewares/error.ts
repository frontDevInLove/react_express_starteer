import { Request, Response, NextFunction } from 'express';


export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
    // Логируем ошибку для разработчика / сервера
    console.error('❌ Необработанная ошибка:', err);

    // Если у ошибки есть свойство status — используем его, иначе 500 (Internal Server Error)
    const status = err.status || 500;

    // Отправляем клиенту JSON-ответ в формате { error: "сообщение" }
    res.status(status).json({
        error: err.message || 'Внутренняя ошибка сервера',
    });
}
