'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, User, Terminal, Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MessageToolbar } from './MessageToolbar'
import { SourceCard } from './SourceCard'

interface Source {
  fileName: string
  page: number
  snippet: string
  match: number
}

interface ChatBubbleProps {
  message: string
  isUser: boolean
  timestamp: string
  sources?: Source[]
  onRegenerate?: () => void
}

export function ChatBubble({
  message,
  isUser,
  timestamp,
  sources = [],
  onRegenerate
}: ChatBubbleProps) {
  const [showSources, setShowSources] = useState(false)
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null)

  const handleCopyText = () => {
    navigator.clipboard.writeText(message)
  }

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code)
    setCopiedCodeIdx(idx)
    setTimeout(() => setCopiedCodeIdx(null), 2000)
  }

  // Simple parser to render markdown syntax (headers, bullet points, bold, code blocks)
  const renderMessageContent = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g)
    let codeBlockCount = 0

    return parts.map((part, idx) => {
      // Is code block
      if (part.startsWith('```') && part.endsWith('```')) {
        const currentIdx = codeBlockCount++
        const lines = part.slice(3, -3).trim().split('\n')
        const language = lines[0] && !lines[0].includes(' ') ? lines[0] : 'code'
        const codeContent = language === 'code' ? lines.join('\n') : lines.slice(1).join('\n')

        return (
          <div key={idx} className="my-3 border border-border/80 rounded-xl overflow-hidden shadow-xs shrink-0 max-w-full">
            <div className="flex items-center justify-between px-4 py-2 bg-secondary text-[11px] font-mono text-muted-foreground border-b border-border/60 select-none">
              <div className="flex items-center gap-1.5 font-semibold">
                <Terminal className="h-3.5 w-3.5" />
                <span>{language}</span>
              </div>
              <button
                onClick={() => handleCopyCode(codeContent, currentIdx)}
                className="flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
              >
                {copiedCodeIdx === currentIdx ? (
                  <>
                    <Check className="h-3 w-3 text-green-500" />
                    <span className="text-green-500 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-muted/60 text-xs font-mono overflow-x-auto text-foreground/95 select-text leading-relaxed">
              <code>{codeContent}</code>
            </pre>
          </div>
        )
      }

      // Handle standard markdown (lists, bold, headers)
      const lines = part.split('\n')
      return (
        <div key={idx} className="space-y-2 select-text">
          {lines.map((line, lineIdx) => {
            // Headers: ### Header
            if (line.startsWith('### ')) {
              return (
                <h4 key={lineIdx} className="text-sm font-bold text-foreground mt-4 mb-2">
                  {parseFormatting(line.slice(4))}
                </h4>
              )
            }
            if (line.startsWith('## ')) {
              return (
                <h3 key={lineIdx} className="text-base font-bold text-foreground mt-5 mb-2.5">
                  {parseFormatting(line.slice(3))}
                </h3>
              )
            }

            // Bullet points: * Item or - Item
            if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
              return (
                <ul key={lineIdx} className="list-disc pl-5 my-1 space-y-1">
                  <li className="text-sm leading-relaxed">
                    {parseFormatting(line.trim().slice(2))}
                  </li>
                </ul>
              )
            }

            // Empty line
            if (line.trim() === '') {
              return <div key={lineIdx} className="h-2" />
            }

            // Standard paragraph
            return (
              <p key={lineIdx} className="text-sm leading-relaxed">
                {parseFormatting(line)}
              </p>
            )
          })}
        </div>
      )
    })
  }

  // Regex replacement for **bold** and `inline code`
  const parseFormatting = (text: string) => {
    const boldRegex = /\*\*(.*?)\*\*/g
    const codeRegex = /`(.*?)`/g

    const elements: React.ReactNode[] = []
    let lastIndex = 0

    // Combine matching
    const matches: Array<{ start: number; end: number; type: 'bold' | 'code'; text: string }> = []
    
    let match
    while ((match = boldRegex.exec(text)) !== null) {
      matches.push({ start: match.index, end: boldRegex.lastIndex, type: 'bold', text: match[1] })
    }
    
    // Reset index for code regex
    codeRegex.lastIndex = 0
    while ((match = codeRegex.exec(text)) !== null) {
      matches.push({ start: match.index, end: codeRegex.lastIndex, type: 'code', text: match[1] })
    }

    // Sort matches by start index
    matches.sort((a, b) => a.start - b.start)

    // filter overlapping matches
    let currentIdx = 0
    const filteredMatches = matches.filter(m => {
      if (m.start >= currentIdx) {
        currentIdx = m.end
        return true
      }
      return false
    })

    lastIndex = 0
    filteredMatches.forEach((m, idx) => {
      if (m.start > lastIndex) {
        elements.push(text.slice(lastIndex, m.start))
      }
      if (m.type === 'bold') {
        elements.push(<strong key={`b-${idx}`} className="font-bold text-foreground">{m.text}</strong>)
      } else {
        elements.push(
          <code key={`c-${idx}`} className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-primary font-semibold">
            {m.text}
          </code>
        )
      }
      lastIndex = m.end
    })

    if (lastIndex < text.length) {
      elements.push(text.slice(lastIndex))
    }

    return elements.length > 0 ? elements : text
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn(
        "flex gap-4 w-full select-none max-w-3xl mx-auto px-4 md:px-0 py-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar Icon */}
      <div className={cn(
        "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border shadow-xs select-none",
        isUser
          ? "bg-secondary border-border text-foreground"
          : "bg-linear-to-tr from-primary/10 to-violet-500/10 border-primary/15 text-primary"
      )}>
        {isUser ? (
          <User className="h-4.5 w-4.5" />
        ) : (
          <Sparkles className="h-4.5 w-4.5" />
        )}
      </div>

      {/* Message Content Container */}
      <div className="flex-1 flex flex-col gap-1 min-w-0">
        {/* Name and time details */}
        <div className={cn("flex items-center gap-2 mb-1 text-[10px] font-semibold text-muted-foreground", isUser ? "flex-row-reverse" : "flex-row")}>
          <span className="text-foreground/80 font-bold">{isUser ? "You" : "Antigravity AI"}</span>
          <span>&bull;</span>
          <span>{timestamp}</span>
        </div>

        {/* Message bubble itself */}
        <div className={cn(
          "px-4.5 py-3 rounded-2xl max-w-full inline-block",
          isUser
            ? "bg-primary text-primary-foreground rounded-tr-none font-medium ml-12 float-right border border-primary/10"
            : "bg-card border border-border/80 rounded-tl-none mr-12 text-foreground/90 font-normal"
        )}>
          {isUser ? (
            <p className="text-sm leading-relaxed select-text whitespace-pre-wrap">{message}</p>
          ) : (
            <div className="space-y-3">{renderMessageContent(message)}</div>
          )}
        </div>

        {/* Message Toolbar & Sources (AI only) */}
        {!isUser && (
          <div className="flex flex-col gap-2.5">
            <MessageToolbar
              onCopy={handleCopyText}
              onRegenerate={onRegenerate}
              onToggleSources={sources.length > 0 ? () => setShowSources(!showSources) : undefined}
              showSources={showSources}
              hasSources={sources.length > 0}
              sourcesCount={sources.length}
            />

            {/* Sources list */}
            <AnimatePresence>
              {showSources && sources.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 pb-2">
                    {sources.map((src, srcIdx) => (
                      <SourceCard
                        key={srcIdx}
                        fileName={src.fileName}
                        page={src.page}
                        snippet={src.snippet}
                        match={src.match}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  )
}
