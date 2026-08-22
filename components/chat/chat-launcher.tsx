"use client"

import Link from "next/link"
import { useState } from "react"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useChatDock } from "@/components/chat/chat-provider"

export function ChatLauncher({ listingId, listingType, label }: { listingId: string; listingType: "job" | "caregiver"; label: string }) {
  const { openConversation, isSignedIn } = useChatDock()
  const [error, setError] = useState("")

  if (!isSignedIn) {
    return <Button size="lg" className="w-full" nativeButton={false} render={<Link href="/login" />}><MessageCircle className="h-4 w-4" />Log in to message</Button>
  }

  async function open() {
    setError("")
    try { await openConversation(listingId, listingType) }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not open this conversation.") }
  }

  return <div className="space-y-2"><Button size="lg" className="w-full" onClick={open}><MessageCircle className="h-4 w-4" />{label}</Button>{error && <p className="text-center text-xs text-destructive">{error}</p>}</div>
}
