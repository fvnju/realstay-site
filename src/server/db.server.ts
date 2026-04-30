import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"

import * as schema from "./db/schema"

let sql: postgres.Sql | undefined
let db: ReturnType<typeof drizzle<typeof schema>> | undefined

export function getSql() {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set")
  }

  sql ??= postgres(databaseUrl, {
    max: 1,
  })

  return sql
}

export function getDb() {
  db ??= drizzle(getSql(), { schema })

  return db
}
