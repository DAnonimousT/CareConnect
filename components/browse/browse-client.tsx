"use client"

import { useMemo, useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ListingCard } from "@/components/listing-card"
import { getCategoryIcon, type Category, type CategoryId, type Listing, type ListingType } from "@/lib/marketplace"

type Props = {
  initialType?: string
  initialCategory?: string
  categories: Category[]
  listings: Listing[]
}

export function BrowseClient({ initialType, initialCategory, categories, listings }: Props) {
  const [type, setType] = useState<ListingType | "all">(
    initialType === "job" || initialType === "caregiver" ? initialType : "all",
  )
  const [category, setCategory] = useState<CategoryId | "all">(
    categories.some((c) => c.id === initialCategory)
      ? (initialCategory as CategoryId)
      : "all",
  )
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState("recommended")

  const results = useMemo(() => {
    let items = listings.filter((l) => {
      if (type !== "all" && l.type !== type) return false
      if (category !== "all" && l.category !== category) return false
      if (query) {
        const q = query.toLowerCase()
        return (
          l.title.toLowerCase().includes(q) ||
          l.name.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          l.bio.toLowerCase().includes(q)
        )
      }
      return true
    })

    if (sort === "rating") {
      items = [...items].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    } else if (sort === "price-low") {
      items = [...items].sort(
        (a, b) => parseFloat(a.rate.replace(/[^0-9.]/g, "")) - parseFloat(b.rate.replace(/[^0-9.]/g, "")),
      )
    } else if (sort === "price-high") {
      items = [...items].sort(
        (a, b) => parseFloat(b.rate.replace(/[^0-9.]/g, "")) - parseFloat(a.rate.replace(/[^0-9.]/g, "")),
      )
    }
    return items
  }, [type, category, query, sort])

  const typeTabs: { value: ListingType | "all"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "caregiver", label: "Caregivers" },
    { value: "job", label: "Jobs" },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Browse care & jobs</h1>
        <p className="text-muted-foreground">
          {results.length} {results.length === 1 ? "result" : "results"} found
        </p>
      </div>

      {/* Search + sort bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, keyword or location"
            className="pl-9"
          />
        </div>
        <Select value={sort} onValueChange={(value) => setSort(value ?? "recommended")}>
          <SelectTrigger className="w-full sm:w-48">
            <SlidersHorizontal className="h-4 w-4" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recommended">Recommended</SelectItem>
            <SelectItem value="rating">Highest rated</SelectItem>
            <SelectItem value="price-low">Price: low to high</SelectItem>
            <SelectItem value="price-high">Price: high to low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Type tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {typeTabs.map((t) => (
          <Button
            key={t.value}
            variant={type === t.value ? "default" : "outline"}
            size="sm"
            onClick={() => setType(t.value)}
          >
            {t.label}
          </Button>
        ))}
      </div>

      {/* Category chips */}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          variant={category === "all" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setCategory("all")}
        >
          All services
        </Button>
        {categories.map((c) => {
          const Icon = getCategoryIcon(c.id)
          return (
            <Button
              key={c.id}
              variant={category === c.id ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setCategory(c.id)}
            >
              <Icon className="h-4 w-4" />
              {c.shortLabel}
            </Button>
          )
        })}
      </div>

      {/* Results */}
      {results.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="text-lg font-medium">No results found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your filters or search terms.
          </p>
          <Button
            className="mt-4"
            variant="outline"
            onClick={() => {
              setType("all")
              setCategory("all")
              setQuery("")
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  )
}
