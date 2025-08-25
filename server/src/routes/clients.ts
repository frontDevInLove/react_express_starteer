import { Router } from "express";
import { ClientModel } from "../models/Client";

const router = Router();

router.get("/", async (_req, res) => {
    const docs = await ClientModel.find().lean();
    // Преобразуем _id -> id для фронта
    const clients = docs.map(({ _id, ...rest }) => ({ id: String(_id), ...rest }));
    res.json(clients);
});

export default router;
