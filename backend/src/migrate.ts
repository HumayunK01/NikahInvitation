import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "./db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runMigration() {
  console.log("Running PostgreSQL schema migration...");
  const candidatePaths = [
    path.join(__dirname, "schema.sql"),
    path.join(__dirname, "..", "src", "schema.sql"),
    path.join(process.cwd(), "src", "schema.sql"),
    path.join(process.cwd(), "dist", "schema.sql"),
  ];
  const schemaPath = candidatePaths.find((p) => fs.existsSync(p));
  if (!schemaPath) {
    throw new Error("schema.sql not found");
  }
  const sql = fs.readFileSync(schemaPath, "utf-8");
  
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(sql);
    await client.query("COMMIT");
    console.log("PostgreSQL schema migration completed successfully.");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Migration failed:", error);
    throw error;
  } finally {
    client.release();
  }
}

// If run directly
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("migrate.ts")) {
  runMigration()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
