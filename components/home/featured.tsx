import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ListingCard } from "@/components/listing-card"
import { getListings } from "@/lib/marketplace-queries"

export async function Featured() {
  const featured = await getListings("caregiver", 6)

  return (
    <section className="border-y border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-balance">
              Top-rated caregivers near you
            </h2>
            <p className="mt-3 max-w-lg text-muted-foreground text-pretty">
              Hand-picked, highly reviewed pros ready to help your family.
            </p>
          </div>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/browse?type=caregiver" />}
          >
            Browse all
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  )
}
