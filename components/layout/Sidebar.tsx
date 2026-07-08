'use client'

import React, { useState } from 'react'
import {
  MessageSquare,
  FileUp,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Compass,
  Database,
  User,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react'
import { NavigationItem } from './NavigationItem'
import { ThemeToggle } from '../common/ThemeToggle'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Sidebar() {
  const pathname = usePathname()
  const {
    isSidebarCollapsed,
    setSidebarCollapsed,
    isMobileSidebarOpen,
    setMobileSidebarOpen,
    chats,
    activeChatId,
    setActiveChatId,
    createNewChat,
    deleteChat,
    renameChat,
    setSettingsOpen
  } = useApp()

  const [editingChatId, setEditingChatId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')

  const handleStartRename = (id: string, currentTitle: string, e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setEditingChatId(id)
    setEditTitle(currentTitle)
  }

  const handleSaveRename = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    renameChat(id, editTitle)
    setEditingChatId(null)
  }

  const handleCancelRename = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setEditingChatId(null)
  }

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    if (confirm('Are you sure you want to delete this conversation?')) {
      deleteChat(id)
    }
  }

  const toggleSidebar = () => {
    setSidebarCollapsed(!isSidebarCollapsed)
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border relative">
      {/* Workspace Header */}
      <div className={cn("p-4 flex items-center justify-between border-b border-sidebar-border h-16 shrink-0", isSidebarCollapsed ? "justify-center" : "")}>
        {!isSidebarCollapsed ? (
          <Link href="/" className="flex items-center gap-2.5 font-semibold text-lg tracking-tight select-none">
            <div className="h-9 w-9 bg-linear-to-tr from-primary to-violet-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 shrink-0">
              <Database className="h-4.5 w-4.5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm leading-none bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">Antigravity RAG</span>
              <span className="text-[10px] text-muted-foreground font-normal mt-0.5">Private Workspace</span>
            </div>
          </Link>
        ) : (
          <Link href="/" className="h-9 w-9 bg-linear-to-tr from-primary to-violet-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 shrink-0 select-none">
            <Database className="h-4.5 w-4.5 text-primary-foreground" />
          </Link>
        )}

        {/* Sidebar Collapse Toggle - Desktop Only */}
        {!isSidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="hidden md:flex p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-sidebar-accent cursor-pointer"
            title="Collapse Sidebar"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Main Navigation */}
      <div className="p-3 space-y-1.5 shrink-0 border-b border-sidebar-border">
        {!isSidebarCollapsed && <div className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-wider px-3 mb-1.5 select-none">Navigation</div>}
        <NavigationItem
          label="Chat Assistant"
          href="/"
          icon={MessageSquare}
          isActive={pathname === '/'}
          isCollapsed={isSidebarCollapsed}
        />
        <NavigationItem
          label="Document Index"
          href="/upload"
          icon={FileUp}
          isActive={pathname === '/upload'}
          isCollapsed={isSidebarCollapsed}
        />
      </div>

      {/* Chat History Section */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
        {/* Create New Chat Button */}
        <button
          onClick={createNewChat}
          className={cn(
            "w-full flex items-center justify-center gap-2 py-2 px-3 border border-dashed border-sidebar-border hover:border-primary/50 text-xs font-semibold rounded-lg hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary cursor-pointer shrink-0 mb-3",
            isSidebarCollapsed ? "p-2 aspect-square rounded-full border-solid bg-sidebar-accent hover:bg-primary hover:text-primary-foreground" : ""
          )}
          title="New Chat"
        >
          <Plus className="h-4 w-4" />
          {!isSidebarCollapsed && <span>New Chat</span>}
        </button>

        {!isSidebarCollapsed && (
          <div className="space-y-1.5">
            <div className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-wider px-3 mb-1.5 select-none">Chat History</div>
            <div className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={cn(
                    "group relative flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium cursor-pointer transition-all duration-150 select-none",
                    chat.id === activeChatId
                      ? "bg-secondary text-foreground shadow-xs font-semibold border-l-2 border-primary pl-2.5"
                      : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
                  )}
                >
                  {editingChatId === chat.id ? (
                    <div className="flex items-center gap-1.5 w-full pr-8">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="bg-background text-foreground text-xs px-1.5 py-0.5 rounded border border-border outline-none w-full"
                        onClick={(e) => e.stopPropagation()}
                        autoFocus
                      />
                      <button
                        onClick={(e) => handleSaveRename(chat.id, e)}
                        className="p-1 bg-primary text-primary-foreground rounded hover:opacity-90 cursor-pointer"
                      >
                        <Check className="h-3 w-3" />
                      </button>
                      <button
                        onClick={handleCancelRename}
                        className="p-1 bg-muted text-muted-foreground rounded hover:bg-muted/80 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="truncate pr-12 flex items-center gap-2">
                        <MessageSquare className="h-3.5 w-3.5 shrink-0 opacity-60" />
                        <span className="truncate">{chat.title}</span>
                      </div>

                      {/* Hover Actions */}
                      <div className="absolute right-2 opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                        <button
                          onClick={(e) => handleStartRename(chat.id, chat.title, e)}
                          className="p-1 text-muted-foreground hover:text-foreground hover:bg-background/80 rounded transition-colors cursor-pointer"
                          title="Rename"
                        >
                          <Edit2 className="h-3 w-3" />
                        </button>
                        <button
                          onClick={(e) => handleDelete(chat.id, e)}
                          className="p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Section */}
      <div className="p-3 border-t border-sidebar-border shrink-0 space-y-1.5 bg-sidebar-accent/10">
        <div className={cn("flex items-center gap-2", isSidebarCollapsed ? "flex-col justify-center gap-4" : "justify-between px-1")}>
          <ThemeToggle />
          <button
            onClick={() => setSettingsOpen(true)}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors cursor-pointer"
            title="Settings"
          >
            <Settings className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* User profile */}
        <div className={cn(
          "flex items-center gap-3 p-2 rounded-xl transition-all",
          isSidebarCollapsed ? "justify-center" : "bg-sidebar-accent/30 hover:bg-sidebar-accent/60"
        )}>
          <div className="h-8 w-8 rounded-lg bg-linear-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
            JD
          </div>
          {!isSidebarCollapsed && (
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-semibold truncate leading-none">John Doe</span>
              <span className="text-[10px] text-muted-foreground truncate mt-0.5">john@example.com</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden md:block shrink-0 h-screen"
        animate={{ width: isSidebarCollapsed ? 70 : 280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="w-full h-full">
          {sidebarContent}
        </div>
      </motion.aside>

      {/* Mobile Drawer (Uses mobile context) */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="md:hidden fixed inset-0 bg-black z-40"
            />
            {/* Drawer panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="md:hidden fixed inset-y-0 left-0 w-72 z-50 shadow-2xl h-full"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
