"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { ChatDock, type Conversation } from "@/components/chat/chat-dock"

type ChatDockContextValue = {
  openConversation: (listingId: string, listingType: "job" | "caregiver") => Promise<void>
  isSignedIn: boolean
}

const ChatDockContext = createContext<ChatDockContextValue | null>(null)

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [openIds, setOpenIds] = useState<string[]>([])

  const loadConversations = useCallback(async () => {
    if (!session?.user?.id) return setConversations([])
    const response = await fetch("/api/conversations")
    if (response.ok) setConversations(await response.json())
  }, [session?.user?.id])

  useEffect(() => {
    void loadConversations()
    const timer = window.setInterval(loadConversations, 15000)
    return () => window.clearInterval(timer)
  }, [loadConversations])

  const openConversation = useCallback(async (listingId: string, listingType: "job" | "caregiver") => {
    const response = await fetch("/api/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ listingId, listingType }),
    })
    if (!response.ok) throw new Error((await response.json()).error ?? "Could not open this conversation.")
    const { id } = await response.json()
    setOpenIds((current) => current.includes(id) ? current : [...current, id])
    await loadConversations()
  }, [loadConversations])

  const closeConversation = useCallback((id: string) => {
    setOpenIds((current) => current.filter((item) => item !== id))
  }, [])

  const showConversation = useCallback((id: string) => {
    setOpenIds((current) => current.includes(id) ? current : [...current, id])
  }, [])

  return (
    <ChatDockContext.Provider value={{ openConversation, isSignedIn: Boolean(session?.user?.id) }}>
      {children}
      {session?.user?.id && (
        <ChatDock
          conversations={conversations}
          openIds={openIds}
          currentUserId={session.user.id}
          onClose={closeConversation}
          onShow={showConversation}
          onRefresh={loadConversations}
        />
      )}
    </ChatDockContext.Provider>
  )
}

export function useChatDock() {
  const value = useContext(ChatDockContext)
  if (!value) throw new Error("useChatDock must be used inside ChatProvider")
  return value
}
