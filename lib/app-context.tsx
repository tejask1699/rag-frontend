'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface FileItem {
  id: string
  name: string
  size: number
  type: string
  uploadDate: string
  status: 'uploading' | 'processing' | 'completed' | 'error'
  progress: number
}

export interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: string
  sources?: Array<{
    fileName: string
    page: number
    snippet: string
    match: number
  }>
}

export interface ChatThread {
  id: string
  title: string
  createdAt: string
  messages: Message[]
}

export interface AppSettings {
  model: 'gpt-4o' | 'claude-3-5' | 'gemini-1-5' | 'cursor-fast'
  temperature: number
  systemPrompt: string
}

interface AppContextType {
  isSidebarCollapsed: boolean
  setSidebarCollapsed: (val: boolean) => void
  isMobileSidebarOpen: boolean
  setMobileSidebarOpen: (val: boolean) => void
  chats: ChatThread[]
  activeChatId: string
  setActiveChatId: (id: string) => void
  files: FileItem[]
  setFiles: React.Dispatch<React.SetStateAction<FileItem[]>>
  settings: AppSettings
  updateSettings: (newSettings: Partial<AppSettings>) => void
  createNewChat: () => string
  deleteChat: (id: string) => void
  addMessageToActiveChat: (content: string, isUser: boolean, sources?: Message['sources']) => void
  clearActiveChat: () => void
  isSettingsOpen: boolean
  setSettingsOpen: (val: boolean) => void
  renameChat: (id: string, newTitle: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const INITIAL_CHATS: ChatThread[] = [
  {
    id: 'chat-1',
    title: 'Financial Q4 Analysis',
    createdAt: '2026-07-08',
    messages: [
      {
        id: 'm1',
        content: 'Hi! I have uploaded the Q4 Financial Report. What details would you like me to summarize?',
        isUser: false,
        timestamp: '07:30 PM',
      },
      {
        id: 'm2',
        content: 'Summarize the revenue breakdown and operating margins.',
        isUser: true,
        timestamp: '07:32 PM',
      },
      {
        id: 'm3',
        content: `Based on the **Q4 Financial Report**, here is a summary of the revenue performance and operating margins:\n\n### Revenue Breakdown\n*   **Total Revenue**: $48.2M (up **14% YoY**)\n*   **Software-as-a-Service (SaaS)**: $32.5M (representing **67%** of total, up **22% YoY**)\n*   **Professional Services**: $10.2M (representing **21%** of total)\n*   **Ad-hoc Integrations**: $5.5M (representing **12%** of total)\n\n### Operating Margins\n*   **Gross Margin**: **74.5%** (expanded by **120 bps** due to server infrastructure optimization)\n*   **Operating Income (non-GAAP)**: $9.8M\n*   **Operating Margin**: **20.3%**\n\nThe expansion in SaaS subscriptions remains the key driver of the bottom-line growth, matching our targets for this quarter. Let me know if you want a detailed review of the operational expenses!`,
        isUser: false,
        timestamp: '07:33 PM',
        sources: [
          {
            fileName: 'Sample Document.pdf',
            page: 2,
            snippet: 'Q4 SaaS Revenue stood at $32.5M, a major contributor to our overall 14% year-over-year revenue expansion which reached $48.2M.',
            match: 94,
          },
          {
            fileName: 'Sample Document.pdf',
            page: 5,
            snippet: 'Gross margin improved to 74.5% versus 73.3% in the same quarter last year, reflecting reduced hosting costs.',
            match: 89,
          }
        ]
      }
    ]
  },
  {
    id: 'chat-2',
    title: 'Legal Agreement Review',
    createdAt: '2026-07-07',
    messages: [
      {
        id: 'm4',
        content: 'Hello. I have parsed the NDA document. Ask me about termination terms or liability limits.',
        isUser: false,
        timestamp: '03:15 PM',
      }
    ]
  }
]

const INITIAL_FILES: FileItem[] = [
  {
    id: 'f-1',
    name: 'Sample Document.pdf',
    size: 2048576,
    type: 'application/pdf',
    uploadDate: '2026-07-08',
    status: 'completed',
    progress: 100,
  },
  {
    id: 'f-2',
    name: 'Product Roadmap.docx',
    size: 1048576,
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    uploadDate: '2026-07-07',
    status: 'completed',
    progress: 100,
  }
]

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [chats, setChats] = useState<ChatThread[]>(INITIAL_CHATS)
  const [activeChatId, setActiveChatId] = useState<string>('chat-1')
  const [files, setFiles] = useState<FileItem[]>(INITIAL_FILES)
  const [isSettingsOpen, setSettingsOpen] = useState(false)
  const [settings, setSettings] = useState<AppSettings>({
    model: 'gpt-4o',
    temperature: 0.2,
    systemPrompt: 'You are an intelligent RAG assistant. Answer questions accurately based on the provided documents.',
  })

  // Load state from local storage on mount (optional, let's keep it simple with memory first, fallback is fine)
  useEffect(() => {
    const storedSidebar = localStorage.getItem('rag_sidebar_collapsed')
    if (storedSidebar) {
      setSidebarCollapsed(JSON.parse(storedSidebar))
    }
  }, [])

  const handleSetSidebarCollapsed = (val: boolean) => {
    setSidebarCollapsed(val)
    localStorage.setItem('rag_sidebar_collapsed', JSON.stringify(val))
  }

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }

  const createNewChat = () => {
    const newId = `chat-${Date.now()}`
    const newChat: ChatThread = {
      id: newId,
      title: 'New Conversation',
      createdAt: new Date().toISOString().split('T')[0],
      messages: [
        {
          id: `m-${Date.now()}`,
          content: 'Hello! I am ready to search your documents. Ask me anything!',
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(newId)
    return newId
  }

  const deleteChat = (id: string) => {
    setChats((prev) => {
      const filtered = prev.filter((c) => c.id !== id)
      if (activeChatId === id) {
        if (filtered.length > 0) {
          setActiveChatId(filtered[0].id)
        } else {
          // If no chats left, create a fresh empty one
          const freshId = `chat-${Date.now()}`
          const freshChat: ChatThread = {
            id: freshId,
            title: 'New Conversation',
            createdAt: new Date().toISOString().split('T')[0],
            messages: [
              {
                id: `m-${Date.now()}`,
                content: 'Hello! I am ready to search your documents. Ask me anything!',
                isUser: false,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ],
          }
          setActiveChatId(freshId)
          return [freshChat]
        }
      }
      return filtered
    })
  }

  const renameChat = (id: string, newTitle: string) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle.trim() || 'Untitled Chat' } : c))
    )
  }

  const addMessageToActiveChat = (
    content: string,
    isUser: boolean,
    sources?: Message['sources']
  ) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const newMessage: Message = {
      id: `m-${Date.now()}-${Math.random()}`,
      content,
      isUser,
      timestamp,
      sources,
    }

    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id === activeChatId) {
          // Auto rename thread from the first user question if it still has the default title
          let updatedTitle = chat.title
          if (chat.title === 'New Conversation' && isUser) {
            updatedTitle = content.length > 28 ? content.substring(0, 25) + '...' : content
          }
          return {
            ...chat,
            title: updatedTitle,
            messages: [...chat.messages, newMessage],
          }
        }
        return chat
      })
    )
  }

  const clearActiveChat = () => {
    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id === activeChatId) {
          return {
            ...chat,
            messages: [
              {
                id: `m-${Date.now()}`,
                content: 'Hello! I am ready to search your documents. Ask me anything!',
                isUser: false,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ],
          }
        }
        return chat
      })
    )
  }

  return (
    <AppContext.Provider
      value={{
        isSidebarCollapsed,
        setSidebarCollapsed: handleSetSidebarCollapsed,
        isMobileSidebarOpen,
        setMobileSidebarOpen,
        chats,
        activeChatId,
        setActiveChatId,
        files,
        setFiles,
        settings,
        updateSettings,
        createNewChat,
        deleteChat,
        addMessageToActiveChat,
        clearActiveChat,
        isSettingsOpen,
        setSettingsOpen,
        renameChat,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
