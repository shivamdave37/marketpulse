import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Client } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const targetDir = process.argv[2];

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is required to run SQL files.");
  process.exit(1);
}

if (!targetDir) {
  console.error("Usage: node scripts/run-sql-files.js <directory>");
  process.exit(1);
}

async function main() {
  const directory = path.resolve(rootDir, "..", targetDir);
  const files = (await fs.readdir(directory))
    .filter((file) => file.endsWith(".sql"))
    .sort((a, b) => a.localeCompare(b));

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
  });

  await client.connect();

  try {
    for (const file of files) {
      const fullPath = path.join(directory, file);
      const sql = await fs.readFile(fullPath, "utf8");
      console.log(`Applying ${fullPath}`);
      await client.query(sql);
    }
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
