import 'dotenv/config';

export const config = {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: Number(process.env.PORT) || 4000,
    mongoUrl: process.env.MONGODB_URL || 'mongodb://localhost:27017/app_dev',
    corsOrigin: process.env.CORS_ORIGIN || '*',
};
