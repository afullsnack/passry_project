import { drizzle } from "drizzle-orm/d1";
import * as schema from "@passry/db/schema";
import type { D1Database } from "@cloudflare/workers-types";

export type CoreDb = any;

export function createCoreDb(db: D1Database): CoreDb {
  return drizzle(db, { schema });
}
