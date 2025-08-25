import express from "express";
import cors from "cors";
import { clients } from "./data/clients";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());               // разрешим запросы с фронта (5173)
app.use(express.json());

// health-check
app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
});

// наш моковый эндпоинт
app.get("/api/clients", (_req, res) => {
    res.json({ items: clients });
});

app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
});
