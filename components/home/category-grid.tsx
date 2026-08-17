import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getCategories } from "@/lib/marketplace-queries"
import { getCategoryIcon } from "@/lib/marketplace"

export async function CategoryGrid() {
  const categories = await getCategories()
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-balance">
          Care for every part of life
        </h2>
        <p className="mt-3 text-muted-foreground text-pretty">
          Whatever you need help with, find a trusted local pro ready to lend a hand.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const Icon = getCategoryIcon(c.id)
          return (
            <Link
              key={c.id}
              href={`/browse?category=${c.id}`}
              className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="flex items-center gap-1 font-semibold">
                  {c.label}
                  <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
