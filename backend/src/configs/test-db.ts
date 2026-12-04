import process from "node:process"
import { Pool } from "pg";

process.loadEnvFile(".env")

async function test() {
  try {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    const result = await pool.query("SELECT current_database();");
    console.log("Connected to:", result.rows[0].current_database);
    await pool.end();
  } catch (err) {
    console.error("Connection failed:", err);
  }
}

test();