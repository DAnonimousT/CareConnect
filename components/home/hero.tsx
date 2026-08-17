import Link from "next/link"
import Image from "next/image"
import { Search, BadgeCheck, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getStats } from "@/lib/marketplace-queries"

export async function Hero() {
  const stats = await getStats()
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-8 lg:py-24 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
            <BadgeCheck className="h-4 w-4 text-primary" />
            Every caregiver is background-checked
          </span>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Find trusted care for the people you love
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
            Babysitters, tutors, housekeepers, pet sitters and senior caregivers — all in one place.
            Search, connect and book with confidence.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/browse?type=caregiver" />}
            >
              <Search className="h-4 w-4" />
              Find a caregiver
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/post-job" />}
            >
              Post a job — it&apos;s free
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-2xl font-semibold">{s.value}</dt>
                <dd className="text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-xl">
            <Image
              src="/images/hero.png"
              alt="A caregiver helping a child with homework"
              width={720}
              height={720}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-border bg-card p-4 shadow-lg sm:block">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Star className="h-5 w-5 fill-current" />
              </span>
              <div>
                <p className="text-sm font-semibold">4.9 average rating</p>
                <p className="text-xs text-muted-foreground">from 120k+ families</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
