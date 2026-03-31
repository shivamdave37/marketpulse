import pg from "pg";
import { env } from "./env.js";

const { Pool } = pg;

export const hasDatabase = Boolean(env.databaseUrl);

export const pool = hasDatabase
  ? new Pool({
      connectionString: env.databaseUrl,
      ssl: env.nodeEnv === "production" ? { rejectUnauthorized: false } : false,
      max: 10,
      idleTimeoutMillis: 30000
    })
  : null;

export async function withTransaction(handler) {
  if (!pool) {
    return handler(null);
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await handler(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
