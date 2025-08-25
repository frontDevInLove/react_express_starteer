import express from "express";
import cors from "cors";
import { connectDB } from "./db";
import clientsRouter from "./routes/clients";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use("/api/clients", clientsRouter);

// healthcheck для docker-compose
app.get("/healthz", (_req, res) => res.json({ ok: true }));

async function bootstrap() {
    await connectDB();
    app.listen(process.env.PORT || 4000, () =>
        console.log("🚀 Server on", process.env.PORT || 4000)
    );
}

bootstrap().catch(err => { console.error(err); process.exit(1); });
