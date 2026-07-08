'use client'

import { ScrollArea } from '@/components/ui/scroll-area'
import { useEffect, useRef } from 'react'
import { ChatBubble } from './chat-bubble'

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: string
}

interface ChatMessagesProps {
  messages: Message[]
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    const scrollElement = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]')
    if (scrollElement) {
      scrollElement.scrollTop = scrollElement.scrollHeight
    }
  }, [messages])

  return (
    <ScrollArea className="flex-1 pr-4">
      <div className="flex flex-col gap-4 p-4" ref={scrollAreaRef}>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center py-12">
            <div>
              <h3 className="text-lg font-semibold mb-2">Start a conversation</h3>
              <p className="text-sm text-muted-foreground">
                Upload documents and ask questions to analyze them with AI
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              message={msg.content}
              isUser={msg.isUser}
              timestamp={msg.timestamp}
            />
          ))
        )}
      </div>
    </ScrollArea>
  )
}
