'use client'

import React from 'react'
import { AppLayout } from '@/components/app-layout'
import { Header } from '@/components/layout/Header'
import { ChatContainer } from '@/components/chat/ChatContainer'
import { AnimatedBackground } from '@/components/common/AnimatedBackground'
import { useApp } from '@/lib/app-context'

export default function ChatPage() {
  const { settings } = useApp()

  const getModelLabel = () => {
    switch (settings.model) {
      case 'gpt-4o': return 'GPT-4o'
      case 'claude-3-5': return 'Claude 3.5 Sonnet'
      case 'gemini-1-5': return 'Gemini 1.5 Pro'
      case 'cursor-fast': return 'Cursor Fast'
      default: return 'AI Assistant'
    }
  }

  return (
    <AppLayout>
      {/* Floating glow gradient background */}
      <AnimatedBackground />

      {/* Header bar */}
      <Header
        title="Chat Assistant"
        description={`Active intelligence running on ${getModelLabel()} (Temp: ${settings.temperature})`}
      />

      {/* Chat Container */}
      <ChatContainer />
    </AppLayout>
  )
}
