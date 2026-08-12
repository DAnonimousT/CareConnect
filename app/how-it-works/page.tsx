import Link from "next/link"
import { ShieldCheck, Search, MessageCircle, CalendarCheck, Star, Lock } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"

const steps = [
  {
    icon: Search,
    title: "Search & discover",
    description:
      "Browse verified caregiver profiles or post a job describing exactly what you need. Filter by service, location, rate and availability.",
  },
  {
    icon: MessageCircle,
    title: "Connect & interview",
    description:
      "Message candidates directly, read genuine reviews from other families, and review verified profiles to find your match.",
  },
  {
    icon: CalendarCheck,
    title: "Book with confidence",
    description:
      "Agree on schedule and details, then book and pay securely through CareConnect. Build a relationship you can rely on.",
  },
]

const trust = [
  {
    icon: ShieldCheck,
    title: "Background checks",
    description: "Caregivers complete identity and background verification before being listed.",
  },
  {
    icon: Star,
    title: "Verified reviews",
    description: "Read honest reviews from real families who have booked through CareConnect.",
  },
  {
    icon: Lock,
    title: "Secure payments",
    description: "Pay safely through the platform — no cash, no hassle, fully tracked.",
  },
]

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-semibold tracking-tight text-balance">
              How CareConnect works
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              We make finding and offering trusted care simple, safe and stress-free.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={step.title}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="mt-4 inline-block text-sm font-semibold text-primary">
                    Step {i + 1}
                  </span>
                  <h2 className="mt-1 text-xl font-semibold">{step.title}</h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-balance">
                Built on trust & safety
              </h2>
              <p className="mt-3 text-muted-foreground text-pretty">
                Your family&apos;s safety is our priority at every step.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {trust.map((t) => {
                const Icon = t.icon
                return (
                  <div
                    key={t.title}
                    className="rounded-2xl border border-border bg-card p-6 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-semibold">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {t.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">Get started today</h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Find trusted care or start offering your services in minutes.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/browse?type=caregiver" />}
            >
              Find care
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/post" />}
            >
              Become a caregiver
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
