import { randomUUID } from "crypto"
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import type { RowDataPacket } from "mysql2"
import { authOptions } from "@/auth"
import { db } from "@/lib/db"
import { getListing } from "@/lib/marketplace-queries"

type ConversationRow = RowDataPacket & {
  id: string
  listing_id: string
  listing_type: "job" | "caregiver"
  other_user_id: string
  other_name: string
  other_avatar: string | null
  other_verified: boolean
  listing_title: string
  last_message: string | null
  last_message_at: Date | null
  unread_count: number
}

export async function GET() {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: "Please log in first." }, { status: 401 })

  const [rows] = await db.query<ConversationRow[]>(
    `SELECT c.id, c.listing_id, c.listing_type,
      CASE WHEN c.participant_one_id = ? THEN c.participant_two_id ELSE c.participant_one_id END other_user_id,
      u.name other_name, u.profile_image other_avatar, u.is_verified other_verified,
      COALESCE(j.title, cp.headline, 'CareConnect conversation') listing_title,
      (SELECT m.body FROM messages m WHERE m.conversation_id = c.id ORDER BY m.created_at DESC LIMIT 1) last_message,
      (SELECT m.created_at FROM messages m WHERE m.conversation_id = c.id ORDER BY m.created_at DESC LIMIT 1) last_message_at,
      (SELECT COUNT(*) FROM messages m WHERE m.conversation_id = c.id AND m.sender_id <> ? AND m.read_at IS NULL) unread_count
    FROM conversations c
    JOIN users u ON u.id = CASE WHEN c.participant_one_id = ? THEN c.participant_two_id ELSE c.participant_one_id END
    LEFT JOIN job_listings j ON c.listing_type = 'job' AND j.id = c.listing_id
    LEFT JOIN caregiver_profiles cp ON c.listing_type = 'caregiver' AND cp.user_id = c.listing_id
    WHERE c.participant_one_id = ? OR c.participant_two_id = ?
    ORDER BY COALESCE(last_message_at, c.updated_at) DESC`,
    [userId, userId, userId, userId, userId],
  )
  return NextResponse.json(rows.map((row) => ({ ...row, unread_count: Number(row.unread_count) })))
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const body = await request.json().catch(() => null)
  const listingId = typeof body?.listingId === "string" ? body.listingId : ""
  const listingType = body?.listingType === "job" || body?.listingType === "caregiver" ? body.listingType : null
  if (!listingId || !listingType) return NextResponse.json({ error: "A valid listing is required." }, { status: 400 })

  const listing = await getListing(listingId)
  if (!listing || listing.type !== listingType) return NextResponse.json({ error: "This listing is no longer available." }, { status: 404 })
  if (listing.ownerId === userId) return NextResponse.json({ error: "You cannot message yourself about your own listing." }, { status: 400 })

  const [participantOne, participantTwo] = [userId, listing.ownerId].sort()
  const [existing] = await db.query<(RowDataPacket & { id: string })[]>(
    "SELECT id FROM conversations WHERE participant_one_id = ? AND participant_two_id = ? AND listing_id = ?",
    [participantOne, participantTwo, listingId],
  )
  const id = existing[0]?.id ?? randomUUID()
  if (!existing[0]) {
    await db.execute(
      "INSERT INTO conversations (id, participant_one_id, participant_two_id, listing_id, listing_type) VALUES (?, ?, ?, ?, ?)",
      [id, participantOne, participantTwo, listingId, listingType],
    )
  }
  return NextResponse.json({ id })
}
