"use client"

import { useState } from "react"
import { Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"

export type MyOffer = { id: string; type: "job" | "caregiver"; title: string; description: string; location: string; rate: number; availability: string }
export type ProfileDetails = { name: string; phone: string; bio: string }

export function ProfileEditor({ profile, offers: initialOffers }: { profile: ProfileDetails; offers: MyOffer[] }) {
  const [details, setDetails] = useState(profile)
  const [offers, setOffers] = useState(initialOffers)
  const [editing, setEditing] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  async function saveProfile(form: FormData) {
    const response = await fetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) })
    setMessage(response.ok ? "Profile saved." : (await response.json()).error ?? "Could not save profile.")
  }
  async function saveOffer(offer: MyOffer, form: FormData) {
    const next = { ...offer, title: String(form.get("title")), description: String(form.get("description")), location: String(form.get("location")), rate: Number(form.get("rate")), availability: String(form.get("availability")) }
    const response = await fetch(`/api/my-listings/${offer.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) })
    if (!response.ok) return setMessage((await response.json()).error ?? "Could not save offer.")
    setOffers((current) => current.map((item) => item.id === offer.id ? next : item)); setEditing(null); setMessage("Offer saved.")
  }
  async function deleteOffer(offer: MyOffer) {
    if (!window.confirm(`Delete this ${offer.type === "job" ? "job" : "service offer"}?`)) return
    const response = await fetch(`/api/my-listings/${offer.id}`, { method: "DELETE" })
    if (!response.ok) return setMessage((await response.json()).error ?? "Could not delete offer.")
    setOffers((current) => current.filter((item) => item.id !== offer.id)); setMessage("Offer deleted.")
  }
  return (
    <div className="space-y-8">
      <Card><CardContent className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4"><div><h2 className="text-xl font-semibold">Account details</h2><p className="mt-1 text-sm text-muted-foreground">Update the information visible on your profile.</p></div>{message && <p className="text-sm text-primary">{message}</p>}</div>
        <form action={saveProfile} className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" name="name" defaultValue={details.name} required /></div>
          <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" defaultValue={details.phone} /></div>
          <div className="space-y-2 sm:col-span-2"><Label htmlFor="bio">About</Label><Textarea id="bio" name="bio" defaultValue={details.bio} rows={4} /></div>
          <div className="sm:col-span-2"><Button type="submit">Save profile</Button></div>
        </form>
      </CardContent></Card>
      <section><div className="flex items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold tracking-tight">Your offers</h2><p className="mt-1 text-muted-foreground">Jobs you posted and services you offer.</p></div></div>
        <div className="mt-5 space-y-4">
          {offers.length === 0 ? <Card><CardContent className="p-6 text-sm text-muted-foreground">You have not posted any jobs or service offers yet.</CardContent></Card> : offers.map((offer) => (
            <Card key={offer.id}><CardContent className="p-6">
              {editing === offer.id ? <form action={(form) => saveOffer(offer, form)} className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2"><Label>Title</Label><Input name="title" defaultValue={offer.title} required /></div><div className="space-y-2"><Label>Location</Label><Input name="location" defaultValue={offer.location} required /></div><div className="space-y-2"><Label>Rate</Label><Input name="rate" type="number" min="0" step="0.01" defaultValue={offer.rate} required /></div><div className="space-y-2 sm:col-span-2"><Label>Availability</Label><Input name="availability" defaultValue={offer.availability} required /></div><div className="space-y-2 sm:col-span-2"><Label>Description</Label><Textarea name="description" defaultValue={offer.description} rows={4} required /></div><div className="flex gap-2 sm:col-span-2"><Button type="submit">Save offer</Button><Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button></div>
              </form> : <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs font-medium uppercase tracking-wide text-primary">{offer.type === "job" ? "Job posting" : "Service offer"}</p><h3 className="mt-1 font-semibold">{offer.title}</h3><p className="mt-1 text-sm text-muted-foreground">{offer.location} · ${offer.rate} · {offer.availability}</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{offer.description}</p></div><div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setEditing(offer.id)}><Pencil className="h-4 w-4" />Edit</Button><Button size="sm" variant="outline" onClick={() => deleteOffer(offer)} className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" />Delete</Button></div></div>}
            </CardContent></Card>
          ))}
        </div>
      </section>
    </div>
  )
}
