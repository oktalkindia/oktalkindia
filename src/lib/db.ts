import type { Pool, PoolConfig, QueryResult } from "pg";
import { getCloudflareEnv } from "@/lib/cloudflare";

let pool: Pool | undefined;
let pgPromise: typeof import("pg") | undefined;

declare global {
  // eslint-disable-next-line no-var
  var okTalkIndiaPgPool: Pool | undefined;
}

function env(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function toPgPlaceholders(sql: string): string {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

function poolConfig(): PoolConfig {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.DB_SSL === "true"
          ? { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false" }
          : undefined,
      max: 10,
    };
  }

  return {
    host: env("DB_HOST"),
    port: Number(process.env.DB_PORT || 5432),
    user: env("DB_USER"),
    password: env("DB_PASSWORD"),
    database: env("DB_NAME"),
    max: 10,
  };
}

async function getCloudflareD1(): Promise<D1Database | null> {
  const cfEnv = getCloudflareEnv();
  const db = cfEnv?.DB as D1Database | undefined;
  return db ?? null;
}

async function getPool(): Promise<Pool> {
  if (!pgPromise) {
    pgPromise = await import("pg");
  }

  if (process.env.NODE_ENV === "production") {
    if (!pool) {
      pool = new pgPromise.Pool(poolConfig());
    }
    return pool;
  }

  if (!global.okTalkIndiaPgPool) {
    global.okTalkIndiaPgPool = new pgPromise.Pool(poolConfig());
  }

  return global.okTalkIndiaPgPool;
}

async function runPgQuery<T = Record<string, unknown>[]>(
  sql: string,
  params: unknown[] = [],
): Promise<{ rows: T; rowCount: number }> {
  const pgPool = await getPool();
  const pgSql = toPgPlaceholders(sql);
  const result: QueryResult = await pgPool.query(pgSql, params);
  return {
    rows: result.rows as T,
    rowCount: result.rowCount ?? 0,
  };
}

export async function dbQuery<T = Record<string, unknown>[]>(
  sql: string,
  params: unknown[] = [],
): Promise<T> {
  const d1 = await getCloudflareD1();
  if (d1) {
    const statement = d1.prepare(sql).bind(...params);
    const result = await statement.all<Record<string, unknown>>();
    return (result.results || []) as T;
  }

  const { rows } = await runPgQuery<T>(sql, params);
  return rows;
}

export async function dbExecute(
  sql: string,
  params: unknown[] = [],
): Promise<{ insertId: number; affectedRows: number }> {
  const d1 = await getCloudflareD1();
  if (d1) {
    const statement = d1.prepare(sql).bind(...params);
    const result = await statement.run();
    return {
      insertId: Number(result.meta.last_row_id ?? 0),
      affectedRows: Number(result.meta.changes ?? 0),
    };
  }

  const trimmed = sql.trim();
  const isInsert = /^INSERT\s/i.test(trimmed);
  let pgSql = toPgPlaceholders(sql);

  if (isInsert && !/\bRETURNING\b/i.test(pgSql)) {
    pgSql = pgSql.replace(/;\s*$/, "") + " RETURNING id";
  }

  const pgPool = await getPool();
  const result: QueryResult = await pgPool.query(pgSql, params);

  return {
    insertId: Number(result.rows[0]?.id ?? 0),
    affectedRows: result.rowCount ?? 0,
  };
}
