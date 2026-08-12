"use client"

import { useEffect, useRef, useState } from "react"
import { Send, MessageCircle, BadgeCheck } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type Message = {
  id: number
  from: "me" | "them"
  text: string
  time: string
}

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
}

export function MessageDialog({
  name,
  avatar,
  verified,
  isJob,
  triggerLabel,
}: {
  name: string
  avatar?: string
  verified?: boolean
  isJob: boolean
  triggerLabel: string
}) {
  const firstName = name.split(" ")[0]
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "them",
      text: isJob
        ? `Hi! Thanks for your interest in this job. Tell me a bit about your experience and availability.`
        : `Hi there! Thanks for reaching out. I'd be happy to help — what do you have in mind?`,
      time: nowTime(),
    },
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  function send() {
    const text = input.trim()
    if (!text) return
    const mine: Message = { id: Date.now(), from: "me", text, time: nowTime() }
    setMessages((prev) => [...prev, mine])
    setInput("")

    // Simulated auto-reply so the conversation feels alive (frontend mock).
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: "them",
          text: `Thanks for your message! I'll get back to you shortly. Feel free to share any details about timing and location.`,
          time: nowTime(),
        },
      ])
    }, 1200)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) {
      e.preventDefault()
      send()
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="lg" className="w-full">
            <MessageCircle className="h-4 w-4" />
            {triggerLabel}
          </Button>
        }
      />
      <DialogContent className="flex h-[32rem] max-h-[80dvh] flex-col gap-0 p-0 sm:max-w-md">
        <DialogHeader className="flex flex-row items-center gap-3 border-b p-4">
          <Avatar className="h-10 w-10 border border-border">
            {avatar && <AvatarImage src={avatar} alt={name} />}
            <AvatarFallback className="bg-secondary text-secondary-foreground">
              {initials(name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-left">
            <DialogTitle className="flex items-center gap-1 text-base">
              {name}
              {verified && <BadgeCheck className="h-4 w-4 text-primary" />}
            </DialogTitle>
            <p className="text-xs text-muted-foreground">Usually replies within an hour</p>
          </div>
        </DialogHeader>

        <div
          ref={scrollRef}
          className="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.from === "me" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                  m.from === "me"
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm bg-card text-card-foreground ring-1 ring-border"
                }`}
              >
                {m.text}
              </div>
              <span className="mt-1 px-1 text-[0.7rem] text-muted-foreground">{m.time}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${firstName}...`}
            aria-label={`Message ${firstName}`}
            className="h-10 flex-1 rounded-full border border-input bg-background px-4 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <Button
            size="icon"
            className="size-10 rounded-full"
            onClick={send}
            disabled={!input.trim()}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
