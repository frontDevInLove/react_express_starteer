import { Router } from "express";
import { runScraper } from "../scraper";
import path from "path";

const router = Router();

/**
 * GET /api/scraper
 * Качает страницу (по умолчанию — твой Ozon-URL), делает скриншот и отдает файл.
 * query:
 *   - url?: string        — свой URL, если нужно
 *   - headless?: "0"|"1"  — показывать браузер в контейнере (обычно 1)
 */
router.get("/", async (req, res, next) => {
    try {
        await runScraper();
        res.json({ok: true});
    } catch (e) {
        next(e);
    }
});

export default router;
