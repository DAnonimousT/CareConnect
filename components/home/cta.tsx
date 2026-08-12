import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="grid gap-8 overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Ready to find your perfect match?
          </h2>
          <p className="mt-3 max-w-md leading-relaxed text-primary-foreground/80 text-pretty">
            Join thousands of families and caregivers building trusted relationships on CareConnect.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Button
            size="lg"
            variant="secondary"
            nativeButton={false}
            render={<Link href="/signup" />}
          >
            Find care
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            render={<Link href="/post" />}
          >
            Become a caregiver
          </Button>
        </div>
      </div>
    </section>
  )
}
