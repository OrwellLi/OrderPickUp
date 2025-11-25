import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@shared/schema";

let db: any = null;
let pool: any = null;

if (process.env.DATABASE_URL) {
  const connectionString = process.env.DATABASE_URL;
  const client = postgres(connectionString);
  db = drizzle(client, { schema });
  pool = client;
} else {
  // eslint-disable-next-line no-console
  console.warn('Warning: DATABASE_URL environment variable is not set. Database is disabled!');
}

export { db, pool };
