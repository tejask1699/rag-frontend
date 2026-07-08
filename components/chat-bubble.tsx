'use client'

interface ChatBubbleProps {
  message: string
  isUser: boolean
  timestamp?: string
}

export function ChatBubble({ message, isUser, timestamp }: ChatBubbleProps) {
  return (
    <div className={`flex gap-3 animate-in fade-in ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`flex-1 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
        <div
          className={`max-w-xs px-4 py-2 rounded-lg ${
            isUser
              ? 'bg-primary text-primary-foreground rounded-br-none'
              : 'bg-muted text-muted-foreground rounded-bl-none'
          }`}
        >
          <p className="text-sm leading-relaxed">{message}</p>
          {timestamp && (
            <p className="text-xs mt-1 opacity-60">{timestamp}</p>
          )}
        </div>
      </div>
    </div>
  )
}
