import { Router, RequestHandler } from "express";
import prisma from "../db";

export const router = Router();

const statisticsRoute: RequestHandler = async (_req, res) => {
    try {
        const statistics = await prisma.statistics.findMany({ select: { date: true, value: true } });
        return res.json(statistics);
    } catch (err) {
        console.error(err);
        return res.json("Internal error");
    }
};

router.get("/", statisticsRoute);
