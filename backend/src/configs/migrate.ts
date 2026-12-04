/* import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import process from "node:process";

process.loadEnvFile(".env");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

async function main() {
  console.log("Running migrations...");
  
  try {
    await migrate(db, { migrationsFolder: "./drizzle" });
    console.log("Migrations completed successfully");
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
  
  await pool.end();
  process.exit(0);
}

main(); */

import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import process from "node:process";

process.loadEnvFile(".env"); // Must be loaded first

// Create a Postgres pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Test which database we are connected to
async function checkDatabase() {
  const client = await pool.connect();
  try {
    const res = await client.query("SELECT current_database();");
    console.log("✅ Migrations running on DB:", res.rows[0].current_database);
  } finally {
    client.release();
  }
}

// Initialize Drizzle ORM
const db = drizzle(pool);

async function main() {
  await checkDatabase(); // Show current DB

  console.log("Running migrations...");
  try {
    await migrate(db, { migrationsFolder: "./drizzle" });
    console.log("Migrations completed successfully");
  } catch (error: any) {
    console.error("Migration failed:", error);
    if (error.cause) console.error("💡 Cause:", error.cause);
    process.exit(1);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

main();
