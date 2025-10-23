import 'server-only';
import postgres from 'postgres';

const connectionString =
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_URL_NON_POOLING ||
  process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    'Database connection string is missing. Set POSTGRES_URL or DATABASE_URL.',
  );
}

const shouldRequireSSL = !/localhost|127\.0\.0\.1|0\.0\.0\.0|::1/i.test(
  connectionString,
);

const globalForSql = globalThis as typeof globalThis & {
  __sqlInstance__?: ReturnType<typeof postgres>;
};

const sql =
  globalForSql.__sqlInstance__ ||
  postgres(connectionString, {
    ssl: shouldRequireSSL ? 'require' : undefined,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForSql.__sqlInstance__ = sql;
}

export default sql;
