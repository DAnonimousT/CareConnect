import Link from "next/link"
import { notFound } from "next/navigation"
import {
  MapPin,
  Star,
  BadgeCheck,
  Clock,
  Briefcase,
  Check,
  ArrowLeft,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ListingCard } from "@/components/listing-card"
import { MessageDialog } from "@/components/message-dialog"
import { getCategories, getListing, getListings } from "@/lib/marketplace-queries"
import { getCategoryIcon } from "@/lib/marketplace"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const listing = await getListing(id)
  if (!listing) notFound()

  const categories = await getCategories()
  const category = categories.find((item) => item.id === listing.category)
  const Icon = getCategoryIcon(listing.category)
  const isJob = listing.type === "job"

  const related = (await getListings())
    .filter((l) => l.category === listing.category && l.id !== listing.id)
    .slice(0, 3)

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/browse"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to browse
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            {/* Main */}
            <div className="lg:col-span-2">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <Avatar className="h-20 w-20 border border-border">
                  {listing.avatar && <AvatarImage src={listing.avatar} alt={listing.name} />}
                  <AvatarFallback className="bg-secondary text-xl text-secondary-foreground">
                    {initials(listing.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-semibold tracking-tight text-balance">
                      {listing.title}
                    </h1>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1 font-medium text-foreground">
                      {listing.name}
                      {listing.verified && <BadgeCheck className="h-4 w-4 text-primary" />}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {listing.location}
                    </span>
                    {listing.rating && (
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        {listing.rating} ({listing.reviews} reviews)
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {Icon && (
                      <Badge variant="secondary" className="gap-1">
                        <Icon className="h-3.5 w-3.5" />
                        {category?.label}
                      </Badge>
                    )}
                    <Badge variant={isJob ? "default" : "outline"}>
                      {isJob ? "Job posting" : "Available caregiver"}
                    </Badge>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              <section>
                <h2 className="text-lg font-semibold">
                  {isJob ? "About this job" : "About me"}
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">
                  {listing.bio}
                </p>
              </section>

              <section className="mt-8">
                <h2 className="text-lg font-semibold">
                  {isJob ? "Requirements & details" : "Highlights"}
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {listing.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-primary">
                        <Check className="h-3 w-3" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-8 grid gap-4 sm:grid-cols-2">
                <Card>
                  <CardContent className="flex items-center gap-3 p-4">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Experience</p>
                      <p className="text-sm font-medium">{listing.experience}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex items-center gap-3 p-4">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Availability</p>
                      <p className="text-sm font-medium">{listing.availability}</p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardContent className="p-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-semibold">{listing.rate}</span>
                    <span className="text-muted-foreground">{listing.rateUnit}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">Posted {listing.postedAt}</p>

                  <div className="mt-6 flex flex-col gap-3">
                    <MessageDialog
                      name={listing.name}
                      avatar={listing.avatar}
                      verified={listing.verified}
                      isJob={isJob}
                      triggerLabel={isJob ? "Message about this job" : `Message ${listing.name.split(" ")[0]}`}
                    />
                    <Button size="lg" variant="outline" className="w-full">
                      Save to favorites
                    </Button>
                  </div>

                  <Separator className="my-6" />

                  <div className="flex items-start gap-2 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <p>
                      {listing.verified
                        ? "Identity and background verified by CareConnect."
                        : "Verification in progress."}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-semibold tracking-tight">Similar listings</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((l) => (
                  <ListingCard key={l.id} listing={l} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
