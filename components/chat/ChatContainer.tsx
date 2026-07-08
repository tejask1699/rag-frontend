'use client'

import React, { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, Sparkles, MessageSquare, AlertCircle } from 'lucide-react'
import { ChatBubble } from './ChatBubble'
import { ChatInput } from './ChatInput'
import { EmptyState } from './EmptyState'
import { LoadingSpinner } from '../common/LoadingSpinner'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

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

  // Process mock AI response streaming
  const handleSendMessage = (text: string, attachedFileId?: string) => {
    // 1. Add user message
    addMessageToActiveChat(text, true)
    setIsAiGenerating(true)

    // 2. Fetch file info if attached
    const attachedFile = files.find(f => f.id === attachedFileId)

    // 3. Simulate response generation after a brief "thinking" phase
    setTimeout(() => {
      let responseText = ''
      let mockSources: any[] = []

      if (attachedFile) {
        responseText = `Based on the attached file **${attachedFile.name}**, here are the key highlights and findings related to your inquiry:

### Summary of Findings
*   **Context Reference**: Verified under indexing records.
*   **Key Insight**: The document outlines strategic workflows, stating that direct system integration expands throughput by **35%** while decreasing processing overhead.
*   **Recommendation**: We should implement the configurations specified in Section 4.

Would you like me to extract more details or compile a table of the core metrics?`

        mockSources = [
          {
            fileName: attachedFile.name,
            page: 1,
            snippet: `System integrations expand baseline throughput capabilities by roughly 35%, scaling efficiency parameters significantly.`,
            match: 95
          },
          {
            fileName: attachedFile.name,
            page: 4,
            snippet: `Operational guidelines in Section 4 recommend standard configuration scripts to prevent schema mismatch hazards.`,
            match: 88
          }
        ]
      } else {
        // General query response
        if (text.toLowerCase().includes('revenue') || text.toLowerCase().includes('financial') || text.toLowerCase().includes('q4')) {
          responseText = `According to the **Sample Document.pdf** available in your knowledge base, here is the breakdown of our Q4 financial milestones:

### Highlights
*   **Revenue Growth**: Total sales climbed to **$48.2M** (up **14% YoY**).
*   **SaaS Performance**: Subscription revenue reached **$32.5M**, comprising **67%** of the entire mix.
*   **Margins**: Gross margin expanded to **74.5%** owing to improved cloud cost controls.

Let me know if you would like to run a forecast comparison with Q3.`
          
          mockSources = [
            {
              fileName: 'Sample Document.pdf',
              page: 2,
              snippet: 'Q4 SaaS Revenue stood at $32.5M, a major contributor to our overall 14% year-over-year revenue expansion which reached $48.2M.',
              match: 94
            }
          ]
        } else {
          responseText = `I have searched across your **${files.length} indexed documents** and prepared the following answer:

We can confirm that all standard integrations are active. The documents suggest that keeping schema definitions synchronized is critical for preventing runtime faults in production.

### Recommended Next Steps:
1.  **Audit current index files** on the Document Index page.
2.  **Attach specific document cards** in this search bar to run deep queries on them.
3.  **Configure model temperature settings** using the toggle options in the header.

Let me know if you have specific parameters you'd like to inspect!`

          if (files.length > 0) {
            mockSources = [
              {
                fileName: files[0].name,
                page: 1,
                snippet: 'All baseline configurations and schema mappings must align with core specifications during deployment phases.',
                match: 91
              }
            ]
          }
        }
      }

      // 4. Simulate a typewriter streaming effect
      setIsAiGenerating(false)
      
      // Let's stream it by adding messages
      let currentLength = 0
      const words = responseText.split(' ')
      let streamedResponse = ''
      
      // For simplicity in mock state, we can add the complete message, but let's add it with a rapid typing effect or a smooth drop-in animation.
      // To simulate streaming, let's create a temporary message ID, and update it in context, but since our context has simple push,
      // let's add the message directly! It's super fast, and we can animate the text entering!
      addMessageToActiveChat(responseText, false, mockSources.length > 0 ? mockSources : undefined)
    }, 1800)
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
    handleSendMessage(prompt)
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
