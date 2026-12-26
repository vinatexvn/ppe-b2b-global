/** PostgreSQL access shared by the RFQ store, the outbox worker and the Telegram callback. */
import { Pool } from "pg";

/** The part of pg's PoolClient this module uses. */
export interface PgClient {
  query(sql: string, params?: unknown[]): Promise<{ rows: Record<string, unknown>[] }>;
  /** Passing true discards the connection instead of returning it to the pool. */
  release(destroy?: boolean): void;
}

export interface PgPool {
  connect(): Promise<PgClient>;
  end?(): Promise<void>;
}

/** Commits when `work` resolves; rolls back and rethrows when it rejects. */
export async function withTransaction<T>(
  pool: PgPool,
  work: (client: PgClient) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  let broken = false;
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    await client.query("ROLLBACK").catch(() => {
      broken = true;
    });
    throw e;
  } finally {
    client.release(broken);
  }
}

export function createPgPool(connectionString: string): PgPool {
  const pool = new Pool({
    connectionString,
    max: 5,
    connectionTimeoutMillis: 5000,
    query_timeout: 10_000,
  });
  // without a listener, an idle connection dropped by the server would crash the process
  pool.on("error", (e) => console.error("rfq: idle PostgreSQL connection failed", e.message));
  return pool;
}
