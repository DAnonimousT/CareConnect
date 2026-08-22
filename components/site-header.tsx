"use client"

import Link from "next/link"
import { useState } from "react"
import { signOut, useSession } from "next-auth/react"
import { ChevronDown, Heart, Menu, Plus, UserRound, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navLinks = [
  { href: "/browse", label: "Browse" },
  { href: "/how-it-works", label: "How it Works" },
]

function initials(name: string) { return name.split(" ").map((part) => part[0]).slice(0, 2).join("") }

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const { data: session } = useSession()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Heart className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight">CareConnect</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {session?.user ? (
            <>
              <Button nativeButton={false} render={<Link href="/post-job" />}>
                <Plus className="h-4 w-4" />
                Post a job
              </Button>
              <Button variant="outline" nativeButton={false} render={<Link href="/offer-service" />}>
                Offer your service
              </Button>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen((value) => !value)}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                >
                  <Avatar className="h-7 w-7"><AvatarImage src={session.user.image ?? undefined} alt="" /><AvatarFallback>{initials(session.user.name ?? "User")}</AvatarFallback></Avatar>
                  {session.user.name}
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-40 rounded-lg border border-border bg-card p-1 shadow-lg" role="menu">
                    <Link href="/profile" onClick={() => setAccountOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted" role="menuitem">
                      <UserRound className="h-4 w-4" />
                      Profile
                    </Link>
                    <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-muted" role="menuitem">
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Button variant="ghost" nativeButton={false} render={<Link href="/login" />}>Log in</Button>
              <Button nativeButton={false} render={<Link href="/signup" />}>Sign up</Button>
            </>
          )}
        </div>

        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              {session?.user ? (
                <>
                  <Button nativeButton={false} render={<Link href="/post-job" onClick={() => setOpen(false)} />}>
                    <Plus className="h-4 w-4" />
                    Post a job
                  </Button>
                  <Button variant="outline" nativeButton={false} render={<Link href="/offer-service" onClick={() => setOpen(false)} />}>Offer your service</Button>
                  <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>Log out</Button>
                </>
              ) : (
                <>
                  <Button variant="outline" nativeButton={false} render={<Link href="/login" onClick={() => setOpen(false)} />}>Log in</Button>
                  <Button nativeButton={false} render={<Link href="/signup" onClick={() => setOpen(false)} />}>Sign up</Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
