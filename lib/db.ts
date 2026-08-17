import mysql, { type Pool } from "mysql2/promise"

const required = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"] as const

function config() {
  for (const key of required) {
    if (!process.env[key]) throw new Error(`Missing required database environment variable: ${key}`)
  }
  return {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  }
}

const globalForDb = globalThis as unknown as { pool?: Pool }

export const db = globalForDb.pool ?? mysql.createPool(config())

if (process.env.NODE_ENV !== "production") globalForDb.pool = db
