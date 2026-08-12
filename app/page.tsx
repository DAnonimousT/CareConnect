import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/home/hero"
import { CategoryGrid } from "@/components/home/category-grid"
import { Featured } from "@/components/home/featured"
import { HowItWorks } from "@/components/home/how-it-works"
import { CTA } from "@/components/home/cta"

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <Featured />
        <HowItWorks />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  )
}
