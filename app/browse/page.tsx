import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BrowseClient } from "@/components/browse/browse-client"
import { getCategories, getListings } from "@/lib/marketplace-queries"

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; category?: string }>
}) {
  const params = await searchParams
  const [categories, listings] = await Promise.all([getCategories(), getListings()])

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense>
          <BrowseClient initialType={params.type} initialCategory={params.category} categories={categories} listings={listings} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  )
}
