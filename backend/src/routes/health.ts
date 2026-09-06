import { Router, Request, Response } from "express";
import { query } from "../db.js";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const start = Date.now();
    const dbCheck = await query("SELECT NOW() as current_time");
    const latencyMs = Date.now() - start;

    res.json({
      status: "ok",
      uptime: Math.floor(process.uptime()),
      timestamp: dbCheck.rows[0].current_time,
      database: {
        status: "connected",
        latencyMs,
      },
      environment: process.env.NODE_ENV || "development",
    });
  } catch (error: any) {
    res.status(503).json({
      status: "degraded",
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      database: {
        status: "disconnected",
        error: error?.message || "Database connection error",
      },
      environment: process.env.NODE_ENV || "development",
    });
  }
});

export default router;
