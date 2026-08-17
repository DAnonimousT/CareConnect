import { randomUUID } from "crypto"
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/auth"
import { db } from "@/lib/db"
import { getListings } from "@/lib/marketplace-queries"

export async function GET() { return NextResponse.json(await getListings()) }

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const body = await request.json().catch(() => null)
  const fields = ["title", "category", "location", "rate", "availability", "description"]
  if (!body || fields.some((field) => !String(body[field] ?? "").trim()) || Number.isNaN(Number(body.rate))) return NextResponse.json({ error: "Please complete all listing fields." }, { status: 400 })
  const id = randomUUID()
  if (body.mode === "profile") {
    await db.execute("INSERT INTO caregiver_profiles (user_id, headline, hourly_rate, experience, availability, location, highlights) VALUES (?, ?, ?, ?, ?, ?, JSON_ARRAY()) ON DUPLICATE KEY UPDATE headline=VALUES(headline), hourly_rate=VALUES(hourly_rate), experience=VALUES(experience), availability=VALUES(availability), location=VALUES(location)", [session.user.id, body.title.trim(), Number(body.rate), "Experience details available on request", body.availability.trim(), body.location.trim()])
    await db.execute("INSERT IGNORE INTO caregiver_profile_categories (caregiver_id, category_id) VALUES (?, ?)", [session.user.id, body.category])
  } else {
    await db.execute("INSERT INTO job_listings (id, client_id, category_id, title, description, location, rate, experience, availability, highlights) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, JSON_ARRAY())", [id, session.user.id, body.category, body.title.trim(), body.description.trim(), body.location.trim(), Number(body.rate), "Experience preferred", body.availability.trim()])
  }
  return NextResponse.json({ ok: true, id: body.mode === "profile" ? session.user.id : id }, { status: 201 })
}
