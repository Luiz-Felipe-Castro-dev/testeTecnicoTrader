import express from 'express';
import cors from "cors";
import dotenv from 'dotenv';
import { router as AccountRouter } from './routes/account';
import { router as StatisticsRouter } from './routes/statistics';
import { router as ChatgptRouter } from './routes/gpt';
import { isAuthMiddleware } from './middlewares/account';

dotenv.config();

const SERVER_PORT = process.env.SERVER_PORT;
const app = express();

app.use(express.json());
app.use(cors());
app.use("/account", AccountRouter);
app.use("/statistics", isAuthMiddleware, StatisticsRouter);
app.use("/chatgpt", isAuthMiddleware, ChatgptRouter);

app.listen(SERVER_PORT, () => {
    console.log(`Server running in http://0.0.0.0:${SERVER_PORT}`);
});