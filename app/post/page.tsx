"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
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
import { categories } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function PostPage() {
  const [mode, setMode] = useState<"job" | "profile">("job")

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            Create a listing
          </h1>
          <p className="mt-2 text-muted-foreground">
            Post a job to find help, or create a profile to offer your services.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setMode("job")}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                mode === "job"
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-primary/40",
              )}
            >
              <span className="text-sm font-semibold">Post a job</span>
              <p className="mt-1 text-xs text-muted-foreground">
                I&apos;m a family looking to hire.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setMode("profile")}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                mode === "profile"
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-primary/40",
              )}
            >
              <span className="text-sm font-semibold">Create a profile</span>
              <p className="mt-1 text-xs text-muted-foreground">
                I&apos;m a caregiver offering services.
              </p>
            </button>
          </div>

          <Card className="mt-6">
            <CardContent className="p-6">
              <form className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="title">
                    {mode === "job" ? "Job title" : "Profile headline"}
                  </Label>
                  <Input
                    id="title"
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
                    <Select>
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
                    <Input id="location" placeholder="City, State" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="rate">
                      {mode === "job" ? "Budget / rate" : "Your rate"}
                    </Label>
                    <Input id="rate" placeholder="e.g. $25" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="availability">Availability</Label>
                    <Input id="availability" placeholder="e.g. Weekday afternoons" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    {mode === "job" ? "Describe the job" : "About you"}
                  </Label>
                  <Textarea
                    id="description"
                    rows={5}
                    placeholder={
                      mode === "job"
                        ? "Share details about the role, schedule and what you're looking for..."
                        : "Tell families about your experience, approach and what makes you a great fit..."
                    }
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <Button type="button" variant="outline">
                    Save draft
                  </Button>
                  <Button type="submit">
                    {mode === "job" ? "Post job" : "Publish profile"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
