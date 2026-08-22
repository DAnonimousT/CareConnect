import { randomUUID } from "crypto"
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import type { RowDataPacket } from "mysql2"
import { authOptions } from "@/auth"
import { db } from "@/lib/db"

async function currentUser() {
  const session = await getServerSession(authOptions)
  return session?.user?.id ?? null
}

async function isParticipant(conversationId: string, userId: string) {
  const [rows] = await db.query<RowDataPacket[]>(
    "SELECT id FROM conversations WHERE id = ? AND (participant_one_id = ? OR participant_two_id = ?)",
    [conversationId, userId, userId],
  )
  return Boolean(rows[0])
}

export async function GET(_request: Request, { params }: RouteContext<"/api/conversations/[id]/messages">) {
  const userId = await currentUser()
  if (!userId) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const { id } = await params
  if (!(await isParticipant(id, userId))) return NextResponse.json({ error: "Conversation not found." }, { status: 404 })

  await db.execute("UPDATE messages SET read_at = CURRENT_TIMESTAMP WHERE conversation_id = ? AND sender_id <> ? AND read_at IS NULL", [id, userId])
  const [rows] = await db.query<(RowDataPacket & { id: string; sender_id: string; body: string; created_at: Date })[]>(
    "SELECT id, sender_id, body, created_at FROM messages WHERE conversation_id = ? ORDER BY created_at ASC, id ASC",
    [id],
  )
  return NextResponse.json(rows)
}

export async function POST(request: Request, { params }: RouteContext<"/api/conversations/[id]/messages">) {
  const userId = await currentUser()
  if (!userId) return NextResponse.json({ error: "Please log in first." }, { status: 401 })
  const { id } = await params
  if (!(await isParticipant(id, userId))) return NextResponse.json({ error: "Conversation not found." }, { status: 404 })
  const body = await request.json().catch(() => null)
  const text = typeof body?.body === "string" ? body.body.trim() : ""
  if (!text) return NextResponse.json({ error: "A message cannot be empty." }, { status: 400 })
  if (text.length > 2000) return NextResponse.json({ error: "Messages can be up to 2,000 characters." }, { status: 400 })

  const messageId = randomUUID()
  await db.execute("INSERT INTO messages (id, conversation_id, sender_id, body) VALUES (?, ?, ?, ?)", [messageId, id, userId, text])
  await db.execute("UPDATE conversations SET updated_at = CURRENT_TIMESTAMP WHERE id = ?", [id])
  const [rows] = await db.query<(RowDataPacket & { id: string; sender_id: string; body: string; created_at: Date })[]>(
    "SELECT id, sender_id, body, created_at FROM messages WHERE id = ?",
    [messageId],
  )
  return NextResponse.json(rows[0], { status: 201 })
}
