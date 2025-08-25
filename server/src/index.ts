import { app } from './app';
import { connectDB, disconnectDB } from './db/connect';
import { config } from './config';

async function bootstrap() {
    // Подключаемся к базе данных MongoDB
    await connectDB();

    // Запускаем HTTP-сервер на указанном порту
    const server = app.listen(config.port, () => {
        console.log(`🚀 Сервер запущен на порту :${config.port} (режим: ${config.nodeEnv})`);
    });

    /**
     * Функция корректного завершения работы (graceful shutdown).
     * Закрывает HTTP-сервер и отключается от базы данных перед выходом.
     */
    const shutdown = (sig: string) => {
        console.log(`${sig} получен. Завершение работы...`);

        server.close(async () => {
            // Пытаемся отключиться от базы, ошибки игнорируем
            await disconnectDB().catch(() => {});
            process.exit(0); // Завершаем процесс
        });
    };

    // Сигналы ОС (Ctrl+C, остановка контейнера и т.д.)
    process.on('SIGINT', () => shutdown('SIGINT'));   // Завершение процесса вручную (Ctrl+C)
    process.on('SIGTERM', () => shutdown('SIGTERM')); // Сигнал от Docker/Kubernetes при остановке контейнера

    // Перехватываем необработанные ошибки, чтобы сервер не падал внезапно
    process.on('uncaughtException', err => {
        console.error('❌ Необработанное исключение:', err);
        shutdown('uncaughtException');
    });

    // Перехватываем необработанные Promise-отклонения
    process.on('unhandledRejection', err => {
        console.error('❌ Необработанный Promise:', err);
        shutdown('unhandledRejection');
    });
}

bootstrap();
