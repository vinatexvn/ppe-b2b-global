/** Scripted pg pool for unit tests: answers each statement by its first words, or fails on it. */
import type { PgPool } from "./db";

export type Rows = Record<string, unknown>[];
export type Answer = Rows | Error | ((params: unknown[]) => Rows);

export function fakePg(answers: Record<string, Answer> = {}) {
  const calls: { sql: string; params: unknown[] }[] = [];
  const pool: PgPool = {
    connect: async () => ({
      async query(sql, params = []) {
        calls.push({ sql, params });
        const key = Object.keys(answers).find((k) => sql.startsWith(k));
        const answer = key === undefined ? [] : (answers[key] as Answer);
        if (answer instanceof Error) throw answer;
        return { rows: typeof answer === "function" ? answer(params) : answer };
      },
      release() {},
    }),
  };
  /** The first three words of each statement, in order. */
  const statements = () => calls.map((c) => c.sql.split(/\s+/).slice(0, 3).join(" "));
  const call = (start: string) => calls.find((c) => c.sql.startsWith(start));
  return { pool, calls, statements, call };
}
