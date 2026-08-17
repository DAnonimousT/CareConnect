const fs = require("fs")
const path = require("path")
const mysql = require("mysql2/promise")

for (const line of fs.readFileSync(path.join(process.cwd(), ".env.local"), "utf8").split(/\r?\n/)) {
  const match = line.match(/^([A-Z0-9_]+)=(.*)$/)
  if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "")
}

async function main() {
  const connection = await mysql.createConnection({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER, password: process.env.DB_PASSWORD, multipleStatements: true })
  await connection.query(fs.readFileSync(path.join(process.cwd(), "db/schema.sql"), "utf8"))
  await connection.end()
  console.log("Database schema is ready.")
}
main().catch((error) => { console.error(error.message); process.exit(1) })
