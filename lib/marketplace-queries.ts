import { db } from "@/lib/db"
import type { Category, CategoryId, Listing, ListingType } from "@/lib/marketplace"
import type { RowDataPacket } from "mysql2"

type Row = RowDataPacket & Record<string, unknown>
const asText = (value: unknown) => String(value ?? "")
const highlights = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.map(String)
  try { return JSON.parse(asText(value) || "[]") } catch { return [] }
}
const postedAt = (value: unknown) => {
  const date = new Date(asText(value))
  const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / 86400000))
  return days === 0 ? "today" : days === 1 ? "1 day ago" : `${days} days ago`
}
function toListing(row: Row, type: ListingType): Listing {
  const rate = Number(row.rate ?? row.hourly_rate)
  return {
    id: asText(row.id), ownerId: asText(row.owner_id ?? row.id), type, category: asText(row.category_id) as CategoryId, title: asText(row.title ?? row.headline),
    name: asText(row.name), avatar: row.profile_image ? asText(row.profile_image) : undefined,
    location: asText(row.location), rate: `$${rate % 1 === 0 ? rate : rate.toFixed(2)}`,
    rateUnit: asText(row.rate_unit), rating: row.rating == null ? undefined : Number(row.rating),
    reviews: Number(row.review_count ?? 0), experience: asText(row.experience), availability: asText(row.availability),
    verified: Boolean(row.is_verified), bio: asText(row.bio ?? row.description), highlights: highlights(row.highlights), postedAt: postedAt(row.created_at),
  }
}

export async function getCategories(): Promise<Category[]> {
  const [rows] = await db.query<Row[]>("SELECT id, name, short_name, description FROM care_categories ORDER BY name")
  return rows.map((r) => ({ id: asText(r.id) as CategoryId, label: asText(r.name), shortLabel: asText(r.short_name), description: asText(r.description) }))
}

export async function getListings(type?: ListingType, limit?: number): Promise<Listing[]> {
  const params: (string | number)[] = []
  const clauses: string[] = []
  if (!type || type === "caregiver") {
    clauses.push(`SELECT cp.user_id id, cp.user_id owner_id, 'caregiver' listing_type, cpc.category_id, cp.headline, u.name, u.profile_image, cp.location, cp.hourly_rate, cp.rate_unit, cp.experience, cp.availability, cp.highlights, u.is_verified, u.bio, u.created_at, AVG(r.rating) rating, COUNT(r.id) review_count FROM caregiver_profiles cp JOIN users u ON u.id = cp.user_id JOIN caregiver_profile_categories cpc ON cpc.caregiver_id = cp.user_id LEFT JOIN reviews r ON r.reviewee_id = u.id GROUP BY cp.user_id, cpc.category_id`)
  }
  if (!type || type === "job") {
    clauses.push(`SELECT j.id, j.client_id owner_id, 'job' listing_type, j.category_id, j.title, u.name, u.profile_image, j.location, j.rate, j.rate_unit, j.experience, j.availability, j.highlights, u.is_verified, j.description, j.created_at, NULL rating, 0 review_count FROM job_listings j JOIN users u ON u.id = j.client_id WHERE j.status = 'open'`)
  }
  let sql = `SELECT * FROM (${clauses.join(" UNION ALL ")}) listings ORDER BY created_at DESC`
  if (limit) { sql += " LIMIT ?"; params.push(limit) }
  const [rows] = await db.query<Row[]>(sql, params)
  return rows.map((r) => toListing(r, asText(r.listing_type) as ListingType))
}

export async function getListing(id: string): Promise<Listing | null> {
  const listings = await getListings()
  return listings.find((listing) => listing.id === id) ?? null
}

export async function getStats() {
  const [rows] = await db.query<(RowDataPacket & { caregivers: number; clients: number; rating: number; cities: number })[]>(
    "SELECT (SELECT COUNT(*) FROM caregiver_profiles) caregivers, (SELECT COUNT(*) FROM users WHERE role IN ('client','both')) clients, COALESCE((SELECT ROUND(AVG(rating), 1) FROM reviews), 0) rating, (SELECT COUNT(DISTINCT location) FROM caregiver_profiles) cities",
  )
  const stat = rows[0]
  return [
    { value: `${stat.caregivers}+`, label: "Trusted caregivers" },
    { value: `${stat.clients}+`, label: "Families served" },
    { value: Number(stat.rating).toFixed(1), label: "Average rating" },
    { value: `${stat.cities}+`, label: "Cities covered" },
  ]
}
