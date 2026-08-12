import { Search, MessageCircle, CalendarCheck } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Search & discover",
    description:
      "Browse verified caregivers or post a job. Filter by service, location, rate and availability.",
  },
  {
    icon: MessageCircle,
    title: "Connect & interview",
    description:
      "Message candidates, read reviews and check verified profiles to find your perfect match.",
  },
  {
    icon: CalendarCheck,
    title: "Book with confidence",
    description:
      "Agree on details, schedule and pay securely. Build a lasting relationship you can trust.",
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-balance">How CareConnect works</h2>
        <p className="mt-3 text-muted-foreground text-pretty">
          Finding great care takes just three simple steps.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <div key={step.title} className="relative text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Icon className="h-7 w-7" />
              </div>
              <span className="mt-4 inline-block text-sm font-semibold text-primary">
                Step {i + 1}
              </span>
              <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
