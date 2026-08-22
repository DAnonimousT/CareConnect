import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/auth"
import { db } from "@/lib/db"
import { saveProfileImage } from "@/lib/profile-image"

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const form = await request.formData().catch(() => null)
  const name = typeof form?.get("name") === "string" ? String(form.get("name")).trim() : ""
  const phone = typeof form?.get("phone") === "string" ? String(form.get("phone")).trim() : ""
  const bio = typeof form?.get("bio") === "string" ? String(form.get("bio")).trim() : ""
  const image = form?.get("image")
  if (!name || !phone) return NextResponse.json({ error: "Your name and phone number are required." }, { status: 400 })
  try {
    const profileImage = image instanceof File && image.size > 0 ? await saveProfileImage(image, session.user.id) : null
    if (profileImage) await db.execute("UPDATE users SET name = ?, phone = ?, bio = ?, profile_image = ? WHERE id = ?", [name, phone, bio || null, profileImage, session.user.id])
    else await db.execute("UPDATE users SET name = ?, phone = ?, bio = ? WHERE id = ?", [name, phone, bio || null, session.user.id])
    const [rows] = await db.query<import("mysql2").RowDataPacket[] & Array<{ profile_image: string | null }>>("SELECT profile_image FROM users WHERE id = ?", [session.user.id])
    return NextResponse.json({ ok: true, profileImage: rows[0]?.profile_image ?? null })
  } catch (error) {
    if (error instanceof Error && (error.message.includes("JPG") || error.message.includes("3 MB"))) return NextResponse.json({ error: error.message }, { status: 400 })
    throw error
  }
}
