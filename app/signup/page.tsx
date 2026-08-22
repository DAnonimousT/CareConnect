"use client"

import Link from "next/link"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Heart, ImagePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SignupPage() {
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const router = useRouter()
  async function submit(form: FormData) {
    setPending(true); setError("")
    const email = String(form.get("email") ?? ""), password = String(form.get("password") ?? "")
    const response = await fetch("/api/auth/signup", { method: "POST", body: form })
    if (!response.ok) { setError((await response.json()).error ?? "Could not create account."); setPending(false); return }
    await signIn("credentials", { email, password, redirect: false }); router.push("/browse?type=job"); router.refresh()
  }

  return (
    <div className="flex min-h-dvh flex-col bg-card/40">
      <header className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Heart className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight">CareConnect</span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Join CareConnect in just a moment.
          </p>

          <form className="mt-6 space-y-4" action={submit}>
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" placeholder="Jane Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+1 555 123 4567" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">About <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <textarea id="bio" name="bio" rows={3} placeholder="Share a little about yourself…" className="flex w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Profile photo <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <div className="flex items-center gap-2"><ImagePlus className="h-4 w-4 text-muted-foreground" /><Input id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp" /></div>
              <p className="text-xs text-muted-foreground">JPG, PNG, or WebP up to 3 MB.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" minLength={8} placeholder="••••••••" required />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" size="lg" disabled={pending}>
              {pending ? "Creating account…" : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
