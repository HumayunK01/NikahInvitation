import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { pool, query } from "./db.js";
import questionsRouter from "./routes/questions.js";
import rsvpsRouter from "./routes/rsvps.js";
import mapRouter from "./routes/map.js";
import { seedQuestions } from "./seed.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || "5000", 10);

// CORS configuration
const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  ...(process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : []),
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.includes(origin) ||
        process.env.NODE_ENV !== "production" ||
        origin.endsWith(".onrender.com") ||
        origin.endsWith(".vercel.app")
      ) {
        return callback(null, true);
      }
      return callback(null, true); // Permissive default for invitation guests across mobile/web
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// Basic Root & Health check
app.get("/", (req: Request, res: Response) => {
  res.json({
    name: "Wedding Invitation API",
    status: "healthy",
    version: "1.0.0",
    docs: {
      health: "/api/health",
      questions: "/api/questions",
      rsvps: "/api/rsvps",
    },
  });
});

app.get("/api/health", async (req: Request, res: Response) => {
  try {
    const dbCheck = await query("SELECT NOW() as current_time");
    res.json({
      status: "ok",
      database: "connected",
      timestamp: dbCheck.rows[0].current_time,
    });
  } catch (error: any) {
    res.status(500).json({
      status: "error",
      database: "disconnected",
      message: error?.message || "Database connection error",
    });
  }
});

// Mount Routes
app.use("/api/questions", questionsRouter);
app.use("/api/rsvps", rsvpsRouter);
app.use("/api/map", mapRouter);

// Database initialization helper: auto-migrates and auto-seeds if questions table is empty
async function initDatabase() {
  try {
    const candidatePaths = [
      path.join(__dirname, "schema.sql"),
      path.join(__dirname, "..", "src", "schema.sql"),
      path.join(process.cwd(), "src", "schema.sql"),
      path.join(process.cwd(), "dist", "schema.sql"),
    ];
    const schemaPath = candidatePaths.find((p) => fs.existsSync(p));
    if (schemaPath) {
      const sql = fs.readFileSync(schemaPath, "utf-8");
      await pool.query(sql);
      console.log("PostgreSQL database tables verified.");
    }

    const check = await query("SELECT COUNT(*) FROM questions");
    const count = parseInt(check.rows[0].count, 10);
    if (count === 0) {
      console.log("No questions found in database. Running initial seed...");
      await seedQuestions();
    } else {
      console.log(`Database ready. ${count} questions found.`);
    }
  } catch (error) {
    console.warn("Notice: Database initialization deferred (will retry when accessed):", (error as any).message);
  }
}

app.listen(port, "0.0.0.0", async () => {
  console.log(`🚀 Wedding Invitation Backend running on http://0.0.0.0:${port}`);
  await initDatabase();
});
