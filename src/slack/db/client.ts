import { drizzle } from "drizzle-orm/d1";
import type { DrizzleD1Database } from "drizzle-orm/d1";
import { slackEnv } from "../env.js";
import * as schema from "./schema.js";

export type SlackDb = DrizzleD1Database<typeof schema>;

let _db: SlackDb | undefined;

/** Typed Drizzle client over the Slack tables, memoized per isolate. */
export function getDb(): SlackDb {
  return (_db ??= drizzle(slackEnv().DB, { schema }));
}
