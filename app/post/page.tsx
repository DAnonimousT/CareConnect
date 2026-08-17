"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import type { Category } from "@/lib/marketplace"

export default function PostPage() {
  const pathname = usePathname()
  const mode = pathname === "/offer-service" ? "profile" : "job"
  const [categories, setCategories] = useState<Category[]>([])
  const [category, setCategory] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const { status } = useSession()
  const router = useRouter()
  useEffect(() => { if (status === "unauthenticated") router.replace("/login") }, [status, router])
  useEffect(() => { fetch("/api/categories").then((r) => r.json()).then(setCategories).catch(() => setError("Could not load care categories.")) }, [])
  async function submit(form: FormData) {
    setPending(true); setError("")
    const response = await fetch("/api/listings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode, category, title: form.get("title"), location: form.get("location"), rate: form.get("rate"), availability: form.get("availability"), description: form.get("description") }) })
    setPending(false)
    if (!response.ok) return setError((await response.json()).error ?? "Could not publish listing.")
    router.push(`/listing/${(await response.json()).id}`)
  }
  if (status === "loading") return null

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            {mode === "job" ? "Post a job" : "Offer your service"}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {mode === "job" ? "Tell caregivers what help you need." : "Create a profile so clients can find you."}
          </p>

          <Card className="mt-6">
            <CardContent className="p-6">
              <form className="space-y-5" action={submit}>
                <div className="space-y-2">
                  <Label htmlFor="title">
                    {mode === "job" ? "Job title" : "Profile headline"}
                  </Label>
                  <Input
                    id="title"
                    name="title"
                    required
                    placeholder={
                      mode === "job"
                        ? "e.g. Part-time nanny for 2 kids"
                        : "e.g. Experienced nanny & newborn specialist"
                    }
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="category">Service type</Label>
                    <Select value={category} onValueChange={(value) => setCategory(value ?? "")}>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" placeholder="City, State" required />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="rate">
                      {mode === "job" ? "Budget / rate" : "Your rate"}
                    </Label>
                    <Input id="rate" name="rate" type="number" min="0" step="0.01" placeholder="e.g. 25" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="availability">Availability</Label>
                    <Input id="availability" name="availability" placeholder="e.g. Weekday afternoons" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    {mode === "job" ? "Describe the job" : "About you"}
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    required
                    rows={5}
                    placeholder={
                      mode === "job"
                        ? "Share details about the role, schedule and what you're looking for..."
                        : "Tell families about your experience, approach and what makes you a great fit..."
                    }
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  {error && <p className="self-center text-sm text-destructive">{error}</p>}
                  <Button type="submit" disabled={pending || !category}>
                    {pending ? "Publishing…" : mode === "job" ? "Post job" : "Publish profile"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
