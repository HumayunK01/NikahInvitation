import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

// Support DATABASE_URL (Render Postgres, Supabase, Neon, etc.) or individual PG* env vars
const connectionString = process.env.DATABASE_URL;

// On Render or cloud Postgres, SSL is usually required
const isProduction = process.env.NODE_ENV === "production" || (connectionString && connectionString.includes("render.com"));

export const pool = new Pool(
  connectionString
    ? {
        connectionString,
        ssl: isProduction ? { rejectUnauthorized: false } : false,
      }
    : {
        host: process.env.PGHOST || "localhost",
        port: parseInt(process.env.PGPORT || "5432", 10),
        user: process.env.PGUSER || "postgres",
        password: process.env.PGPASSWORD || "postgres",
        database: process.env.PGDATABASE || "nikah_invitation",
      }
);

pool.on("error", (err) => {
  console.error("Unexpected error on idle PostgreSQL client", err);
});

export async function query<T extends pg.QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<pg.QueryResult<T>> {
  const start = Date.now();
  const res = await pool.query<T>(text, params);
  const duration = Date.now() - start;
  if (process.env.NODE_ENV !== "production") {
    console.log("Executed query", { text: text.slice(0, 80), duration, rows: res.rowCount });
  }
  return res;
}
