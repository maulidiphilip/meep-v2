import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const g = globalThis as unknown as { pg?: ReturnType<typeof postgres> };
const client = g.pg ?? postgres(process.env.DATABASE_URL!);
if (process.env.NODE_ENV !== "production") g.pg = client;

export const db = drizzle(client);
