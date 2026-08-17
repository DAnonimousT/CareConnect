import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/auth"
import { db } from "@/lib/db"

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const body = await request.json().catch(() => null)
  const name = typeof body?.name === "string" ? body.name.trim() : ""
  if (!name) return NextResponse.json({ error: "Your name is required." }, { status: 400 })
  await db.execute("UPDATE users SET name = ?, phone = ?, bio = ? WHERE id = ?", [name, String(body.phone ?? "").trim() || null, String(body.bio ?? "").trim() || null, session.user.id])
  return NextResponse.json({ ok: true })
}
