import bcrypt from "bcryptjs"
import { randomUUID } from "crypto"
import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const name = typeof body?.name === "string" ? body.name.trim() : ""
  const email = typeof body?.email === "string" ? body.email.toLowerCase().trim() : ""
  const password = typeof body?.password === "string" ? body.password : ""
  const role = "both"
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return NextResponse.json({ error: "Name, a valid email, and an 8+ character password are required." }, { status: 400 })
  try {
    await db.execute("INSERT INTO users (id, name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)", [randomUUID(), name, email, await bcrypt.hash(password, 12), role])
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error: unknown) {
    if ((error as { code?: string }).code === "ER_DUP_ENTRY") return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 })
    throw error
  }
}
