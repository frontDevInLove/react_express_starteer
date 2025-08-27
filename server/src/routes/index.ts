import { Router } from 'express';
import clientsRouter from './clients';
import scraperRouter from './scraper';

export function buildRoutes() {
    const r = Router();

    r.get('/healthz', (_req, res) => res.json({ ok: true }));

    // все API без кеша
    r.use((_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });

    r.use('/clients', clientsRouter);
    r.use('/scraper', scraperRouter);

    return r;
}
