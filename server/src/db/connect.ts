import mongoose from 'mongoose';
import { config } from '../config';

/**
 * Функция подключения к базе данных MongoDB.
 * Использует библиотеку mongoose и строку подключения из конфигурации.
 */
export async function connectDB() {
    console.log(config.mongoUrl);

    // Подключаемся к MongoDB по адресу, указанному в config.mongoUrl
    await mongoose.connect(config.mongoUrl, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 10,
    });

    // Логируем ошибки соединения
    mongoose.connection.on('error', err => console.error('❌ Ошибка Mongo:', err));

    // Если соединение разорвано — предупреждаем
    mongoose.connection.on('disconnected', () => console.warn('⚠️ Соединение с Mongo потеряно'));

    // Успешное подключение
    console.log('✅ Подключение к MongoDB установлено');
}

/**
 * Функция отключения от базы данных MongoDB.
 * Используется при завершении работы приложения (graceful shutdown).
 */
export async function disconnectDB() {
    await mongoose.disconnect();
}
