import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/auth"
import { db } from "@/lib/db"

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const { id } = await params
  const body = await request.json().catch(() => null)
  const fields = ["title", "location", "rate", "availability", "description"]
  if (!body || fields.some((field) => !String(body[field] ?? "").trim()) || Number.isNaN(Number(body.rate))) return NextResponse.json({ error: "Complete all fields before saving." }, { status: 400 })
  if (body.type === "caregiver") {
    if (id !== session.user.id) return NextResponse.json({ error: "Not found." }, { status: 404 })
    await db.execute("UPDATE users u JOIN caregiver_profiles cp ON cp.user_id = u.id SET u.bio = ?, cp.headline = ?, cp.location = ?, cp.hourly_rate = ?, cp.availability = ? WHERE u.id = ?", [body.description.trim(), body.title.trim(), body.location.trim(), Number(body.rate), body.availability.trim(), session.user.id])
  } else {
    const [result] = await db.execute("UPDATE job_listings SET title = ?, description = ?, location = ?, rate = ?, availability = ? WHERE id = ? AND client_id = ?", [body.title.trim(), body.description.trim(), body.location.trim(), Number(body.rate), body.availability.trim(), id, session.user.id])
    if ((result as { affectedRows: number }).affectedRows === 0) return NextResponse.json({ error: "Not found." }, { status: 404 })
  }
  return NextResponse.json({ ok: true })
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const { id } = await params
  if (id === session.user.id) {
    await db.execute("DELETE FROM caregiver_profiles WHERE user_id = ?", [session.user.id])
  } else {
    const [result] = await db.execute("DELETE FROM job_listings WHERE id = ? AND client_id = ?", [id, session.user.id])
    if ((result as { affectedRows: number }).affectedRows === 0) return NextResponse.json({ error: "Not found." }, { status: 404 })
  }
  return NextResponse.json({ ok: true })
}
