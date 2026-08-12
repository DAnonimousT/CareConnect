import Link from "next/link"
import { MapPin, Star, BadgeCheck, Clock } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { getCategory, type Listing } from "@/lib/data"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
}

export function ListingCard({ listing }: { listing: Listing }) {
  const category = getCategory(listing.category)
  const Icon = category?.icon

  return (
    <Link href={`/listing/${listing.id}`} className="group block h-full">
      <Card className="h-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
        <CardContent className="flex h-full flex-col gap-4 p-5">
          <div className="flex items-start gap-3">
            <Avatar className="h-12 w-12 border border-border">
              {listing.avatar && <AvatarImage src={listing.avatar} alt={listing.name} />}
              <AvatarFallback className="bg-secondary text-secondary-foreground">
                {initials(listing.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate font-medium">{listing.name}</p>
                {listing.verified && (
                  <BadgeCheck className="h-4 w-4 shrink-0 text-primary" aria-label="Verified" />
                )}
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span className="truncate">{listing.location}</span>
              </div>
            </div>
            <Badge
              variant={listing.type === "job" ? "secondary" : "outline"}
              className="shrink-0 capitalize"
            >
              {listing.type === "job" ? "Hiring" : "Caregiver"}
            </Badge>
          </div>

          <h3 className="line-clamp-2 font-semibold leading-snug text-pretty group-hover:text-primary">
            {listing.title}
          </h3>

          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {Icon && (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                <Icon className="h-3.5 w-3.5" />
                {category?.shortLabel}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs">
              <Clock className="h-3.5 w-3.5" />
              {listing.availability}
            </span>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
            <div>
              <span className="text-lg font-semibold">{listing.rate}</span>
              <span className="text-sm text-muted-foreground">{listing.rateUnit}</span>
            </div>
            {listing.rating ? (
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-medium">{listing.rating}</span>
                <span className="text-muted-foreground">({listing.reviews})</span>
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">{listing.postedAt}</span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
