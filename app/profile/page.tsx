import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import type { RowDataPacket } from "mysql2"
import { authOptions } from "@/auth"
import { db } from "@/lib/db"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ProfileEditor, type MyOffer } from "@/components/profile-client"

type UserRow = RowDataPacket & { name: string; email: string; role: string; phone: string | null; bio: string | null; profile_image: string | null; created_at: Date }

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect("/login")
  const [rows] = await db.query<UserRow[]>("SELECT name, email, role, phone, bio, profile_image, created_at FROM users WHERE id = ?", [session.user.id])
  const user = rows[0]
  if (!user) redirect("/login")
  const [jobs] = await db.query<(RowDataPacket & { id: string; title: string; description: string; location: string; rate: number; availability: string })[]>("SELECT id, title, description, location, rate, availability FROM job_listings WHERE client_id = ? ORDER BY created_at DESC", [session.user.id])
  const [caregiver] = await db.query<(RowDataPacket & { headline: string; location: string; hourly_rate: number; availability: string })[]>("SELECT headline, location, hourly_rate, availability FROM caregiver_profiles WHERE user_id = ?", [session.user.id])
  const offers: MyOffer[] = [
    ...jobs.map((job) => ({ ...job, rate: Number(job.rate), type: "job" as const })),
    ...caregiver.map((offer) => ({ id: session.user.id, type: "caregiver" as const, title: offer.headline, description: user.bio ?? "", location: offer.location, rate: Number(offer.hourly_rate), availability: offer.availability })),
  ]

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight">Your profile</h1>
          <p className="mt-2 text-muted-foreground">Your CareConnect account details.</p>
          <div className="mt-8"><ProfileEditor profile={{ name: user.name, email: user.email, phone: user.phone ?? "", bio: user.bio ?? "", image: user.profile_image ?? undefined, memberSince: new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(user.created_at)) }} offers={offers} /></div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
