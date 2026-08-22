"use client"

import { useEffect, useRef, useState } from "react"
import { BadgeCheck, ChevronDown, MessageCircle, Send, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export type Conversation = {
  id: string; listing_id: string; listing_type: "job" | "caregiver"; other_user_id: string; other_name: string; other_avatar: string | null; other_verified: boolean; listing_title: string; last_message: string | null; last_message_at: string | null; unread_count: number
}
type Message = { id: string; sender_id: string; body: string; created_at: string }

function initials(name: string) { return name.split(" ").map((part) => part[0]).slice(0, 2).join("") }
function time(value: string) { return new Date(value).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }

function ChatWindow({ conversation, currentUserId, onClose, onRefresh }: { conversation: Conversation; currentUserId: string; onClose: () => void; onRefresh: () => Promise<void> }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [minimized, setMinimized] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    async function load() {
      const response = await fetch(`/api/conversations/${conversation.id}/messages`)
      if (response.ok && active) { setMessages(await response.json()); void onRefresh() }
    }
    void load()
    const timer = window.setInterval(load, 10000)
    return () => { active = false; window.clearInterval(timer) }
  }, [conversation.id, onRefresh])

  useEffect(() => { if (!minimized && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight }, [messages, minimized])

  async function send() {
    const body = input.trim()
    if (!body) return
    setInput("")
    const response = await fetch(`/api/conversations/${conversation.id}/messages`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ body }) })
    if (response.ok) { const message = await response.json(); setMessages((current) => [...current, message]); void onRefresh() }
    else setInput(body)
  }

  return <section className="flex h-[min(30rem,calc(100dvh-6rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-t-xl border border-border bg-card shadow-2xl" aria-label={`Conversation with ${conversation.other_name}`}>
    <header className="flex items-center gap-2 border-b bg-background px-3 py-2.5">
      <Avatar className="h-8 w-8"><AvatarImage src={conversation.other_avatar ?? undefined} alt={conversation.other_name} /><AvatarFallback>{initials(conversation.other_name)}</AvatarFallback></Avatar>
      <div className="min-w-0 flex-1"><div className="flex items-center gap-1 text-sm font-semibold"><span className="truncate">{conversation.other_name}</span>{conversation.other_verified && <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" />}</div><p className="truncate text-xs text-muted-foreground">{conversation.listing_title}</p></div>
      <Button variant="ghost" size="icon-sm" onClick={() => setMinimized((value) => !value)} aria-label={minimized ? "Expand chat" : "Minimize chat"}><ChevronDown className={`h-4 w-4 transition-transform ${minimized ? "rotate-180" : ""}`} /></Button>
      <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close chat"><X className="h-4 w-4" /></Button>
    </header>
    {!minimized && <><div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-3">
      {messages.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">Start the conversation about this listing.</p>}
      {messages.map((message) => <div key={message.id} className={`flex flex-col ${message.sender_id === currentUserId ? "items-end" : "items-start"}`}><p className={`max-w-[82%] rounded-2xl px-3 py-2 text-sm ${message.sender_id === currentUserId ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-background ring-1 ring-border"}`}>{message.body}</p><span className="mt-1 text-[10px] text-muted-foreground">{time(message.created_at)}</span></div>)}
    </div><form className="flex gap-2 border-t p-2" onSubmit={(event) => { event.preventDefault(); void send() }}><input value={input} onChange={(event) => setInput(event.target.value)} maxLength={2000} placeholder={`Message ${conversation.other_name.split(" ")[0]}…`} className="h-9 min-w-0 flex-1 rounded-full border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" /><Button size="icon-sm" className="rounded-full" type="submit" disabled={!input.trim()} aria-label="Send message"><Send className="h-4 w-4" /></Button></form></>}
  </section>
}

export function ChatDock({ conversations, openIds, currentUserId, onClose, onShow, onRefresh }: { conversations: Conversation[]; openIds: string[]; currentUserId: string; onClose: (id: string) => void; onShow: (id: string) => void; onRefresh: () => Promise<void> }) {
  const [trayOpen, setTrayOpen] = useState(false)
  const openConversations = openIds.map((id) => conversations.find((conversation) => conversation.id === id)).filter((conversation): conversation is Conversation => Boolean(conversation))
  const unread = conversations.filter((conversation) => conversation.unread_count > 0)
  const trayConversations = conversations.filter((conversation) => !openIds.includes(conversation.id))
  return <div className="fixed bottom-0 right-3 z-50 flex items-end gap-3 sm:right-5">
    {trayOpen && <div className="mb-0 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-t-xl border border-border bg-card shadow-2xl"><div className="flex items-center justify-between border-b px-4 py-3"><h2 className="font-semibold">Messages</h2><Button variant="ghost" size="icon-sm" onClick={() => setTrayOpen(false)} aria-label="Close messages"><X className="h-4 w-4" /></Button></div><div className="max-h-80 overflow-y-auto p-2">{trayConversations.length === 0 ? <p className="p-4 text-center text-sm text-muted-foreground">No other conversations yet.</p> : trayConversations.map((conversation) => <button key={conversation.id} type="button" onClick={() => { onShow(conversation.id); setTrayOpen(false) }} className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-muted"><Avatar className="h-9 w-9"><AvatarImage src={conversation.other_avatar ?? undefined} alt="" /><AvatarFallback>{initials(conversation.other_name)}</AvatarFallback></Avatar><span className="min-w-0 flex-1"><span className="flex items-center justify-between gap-2"><span className="truncate text-sm font-medium">{conversation.other_name}</span>{conversation.unread_count > 0 && <span className="size-2 shrink-0 rounded-full bg-primary" />}</span><span className="block truncate text-xs text-muted-foreground">{conversation.last_message ?? conversation.listing_title}</span></span></button>)}</div></div>}
    {openConversations.slice(-3).map((conversation) => <ChatWindow key={conversation.id} conversation={conversation} currentUserId={currentUserId} onClose={() => onClose(conversation.id)} onRefresh={onRefresh} />)}
    <Button className="mb-3 rounded-full shadow-lg" onClick={() => setTrayOpen((value) => !value)} aria-label="Open messages"><MessageCircle className="h-5 w-5" />Messages{unread.length > 0 && <span className="flex size-5 items-center justify-center rounded-full bg-primary-foreground text-[11px] text-primary">{unread.length > 9 ? "9+" : unread.length}</span>}</Button>
  </div>
}
