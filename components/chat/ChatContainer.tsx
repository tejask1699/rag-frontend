'use client'

import React, { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, Sparkles, AlertCircle } from 'lucide-react'
import { ChatBubble } from './ChatBubble'
import { ChatInput } from './ChatInput'
import { EmptyState } from './EmptyState'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { useApp } from '@/lib/app-context'
import { searchDocuments } from '@/lib/api'

export function ChatContainer() {
  const {
    chats,
    activeChatId,
    files,
    addMessageToActiveChat
  } = useApp()

  const [isAiGenerating, setIsAiGenerating] = useState(false)
  const [showScrollBottom, setShowScrollBottom] = useState(false)
  
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const activeChat = chats.find(c => c.id === activeChatId)
  const messages = activeChat?.messages || []

  // Check scroll position to toggle the "Scroll to Bottom" button
  const handleScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return
    
    // If user scrolled up more than 300px from the bottom, show button
    const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 300
    setShowScrollBottom(!isNearBottom)
  }

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    const container = scrollContainerRef.current
    if (!container) return
    container.scrollTo({
      top: container.scrollHeight,
      behavior
    })
  }

  // Scroll to bottom when new messages arrive or when AI begins generating
  useEffect(() => {
    setTimeout(() => scrollToBottom('smooth'), 50)
  }, [messages.length, isAiGenerating])

  const handleSendMessage = async (text: string, _attachedFileId?: string) => {
    const query = text.trim()
    if (!query) return

    addMessageToActiveChat(query, true)
    setIsAiGenerating(true)

    try {
      const result = await searchDocuments(query, 3)
      addMessageToActiveChat(result.answer, false, result.sources.map((source) => ({
        fileName: `Document #${source.index + 1}`,
        page: source.index + 1,
        snippet: source.text,
        match: Math.max(0, Math.min(100, Math.round((1 / (1 + source.distance)) * 100))),
      })))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Search failed'
      addMessageToActiveChat(`I couldn’t reach the backend search service. ${message}`, false)
    } finally {
      setIsAiGenerating(false)
    }
  }

  const handleRegenerate = () => {
    if (messages.length < 2) return
    
    // Find last user question
    const lastUserMessageIdx = [...messages].reverse().findIndex(m => m.isUser)
    if (lastUserMessageIdx === -1) return
    
    const lastUserMessage = [...messages].reverse()[lastUserMessageIdx]
    handleSendMessage(lastUserMessage.content)
  }

  const handleSuggestionClick = (prompt: string) => {
    void handleSendMessage(prompt)
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-background relative">
      {/* Scrollable Conversation area */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 md:px-0 py-6 scrollbar-thin select-none"
      >
        <div className="max-w-3xl mx-auto flex flex-col gap-2 min-h-full">
          {messages.length === 0 ? (
            <EmptyState onSuggestionClick={handleSuggestionClick} />
          ) : (
            <div className="space-y-6 pb-24">
              {messages.map((msg, idx) => (
                <ChatBubble
                  key={msg.id}
                  message={msg.content}
                  isUser={msg.isUser}
                  timestamp={msg.timestamp}
                  sources={msg.sources}
                  onRegenerate={idx === messages.length - 1 && !msg.isUser ? handleRegenerate : undefined}
                />
              ))}

              {/* Simulated AI Thinking/Generating bubble */}
              {isAiGenerating && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4 w-full max-w-3xl mx-auto px-4 md:px-0 py-3"
                >
                  <div className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border border-primary/10 bg-linear-to-tr from-primary/10 to-violet-500/10 text-primary shadow-xs">
                    <Sparkles className="h-4.5 w-4.5 animate-pulse" />
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[10px] font-semibold text-muted-foreground">
                      <span className="text-foreground/80 font-bold">Antigravity AI</span>
                      <span>&bull;</span>
                      <span>Thinking...</span>
                    </div>
                    <div className="px-4.5 py-4.5 rounded-2xl bg-card border border-border/80 rounded-tl-none self-start flex items-center gap-3">
                      <LoadingSpinner size="md" />
                      <span className="text-xs text-muted-foreground font-medium">Formulating response...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Floating Scroll to Bottom button */}
      <AnimatePresence>
        {showScrollBottom && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={() => scrollToBottom('smooth')}
            className="absolute bottom-28 right-8 z-30 p-2.5 bg-card hover:bg-secondary border border-border text-foreground rounded-full shadow-lg cursor-pointer hover:shadow-xl transition-all"
            title="Scroll to bottom"
          >
            <ArrowDown className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Prompt Input Panel */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background via-background/95 to-transparent pt-10 pb-6 shrink-0 border-t border-transparent z-20">
        <ChatInput
          onSend={handleSendMessage}
          disabled={isAiGenerating}
          availableFiles={files.filter(f => f.status === 'completed').map(f => ({ id: f.id, name: f.name }))}
        />
      </div>
    </div>
  )
}
