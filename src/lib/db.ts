import { Pool } from "pg";

/**
 * Shared PostgreSQL pool used by every server-side query.
 * The fallback points at the local docker-compose database so a fresh clone
 * runs without a DATABASE_URL; production deployments must set it explicitly.
 */
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://taller:taller@localhost:5433/vs_store",
});

export default pool;

/**
 * Runs a single query on a pooled client and always releases it back,
 * so API routes cannot leak connections under load.
 */
export async function query(text: string, params?: any[]) {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result;
  } finally {
    client.release();
  }
}