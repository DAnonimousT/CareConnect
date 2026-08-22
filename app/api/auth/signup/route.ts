import bcrypt from "bcryptjs"
import { randomUUID } from "crypto"
import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { saveProfileImage } from "@/lib/profile-image"

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null)
  const name = typeof form?.get("name") === "string" ? String(form.get("name")).trim() : ""
  const email = typeof form?.get("email") === "string" ? String(form.get("email")).toLowerCase().trim() : ""
  const phone = typeof form?.get("phone") === "string" ? String(form.get("phone")).trim() : ""
  const bio = typeof form?.get("bio") === "string" ? String(form.get("bio")).trim() : ""
  const password = typeof form?.get("password") === "string" ? String(form.get("password")) : ""
  const image = form?.get("image")
  const role = "both"
  if (!name || !phone || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return NextResponse.json({ error: "Name, phone number, a valid email, and an 8+ character password are required." }, { status: 400 })
  const id = randomUUID()
  try {
    const profileImage = image instanceof File && image.size > 0 ? await saveProfileImage(image, id) : null
    await db.execute("INSERT INTO users (id, name, email, password_hash, role, phone, bio, profile_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", [id, name, email, await bcrypt.hash(password, 12), role, phone, bio || null, profileImage])
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error: unknown) {
    if ((error as { code?: string }).code === "ER_DUP_ENTRY") return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 })
    if (error instanceof Error && (error.message.includes("JPG") || error.message.includes("3 MB"))) return NextResponse.json({ error: error.message }, { status: 400 })
    throw error
  }
}
