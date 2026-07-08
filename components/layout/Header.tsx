'use client'

import React from 'react'
import { Menu, PanelLeft, Settings, Database, Sparkles, FolderOpen } from 'lucide-react'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface HeaderProps {
  title: string
  description?: string
}

export function Header({ title, description }: HeaderProps) {
  const {
    isSidebarCollapsed,
    setSidebarCollapsed,
    setMobileSidebarOpen,
    files,
    setSettingsOpen
  } = useApp()

  const readyFilesCount = files.filter(f => f.status === 'completed').length

  return (
    <header className="h-16 border-b border-border bg-background/50 backdrop-blur-md flex items-center justify-between px-4 md:px-6 shrink-0 z-30 sticky top-0">
      {/* Left side triggers & breadcrumbs */}
      <div className="flex items-center gap-3">
        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
          title="Open Menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Desktop expand trigger (only visible when sidebar is collapsed) */}
        {isSidebarCollapsed && (
          <button
            onClick={() => setSidebarCollapsed(false)}
            className="hidden md:flex p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
            title="Expand Sidebar"
          >
            <PanelLeft className="h-4.5 w-4.5" />
          </button>
        )}

        {/* Divider if sidebar collapsed */}
        {isSidebarCollapsed && <div className="hidden md:block h-4 w-px bg-border mx-1" />}

        {/* Title and breadcrumb */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold tracking-tight text-foreground">{title}</span>
            {title === 'Chat Assistant' && (
              <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                <Sparkles className="h-2.5 w-2.5" />
                AI Active
              </span>
            )}
          </div>
          {description && (
            <span className="hidden sm:inline-block text-[11px] text-muted-foreground truncate max-w-[300px] md:max-w-[450px]">
              {description}
            </span>
          )}
        </div>
      </div>

      {/* Right side quick info & settings */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Indexed documents quick-indicator */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-2 px-2.5 py-1.2 rounded-lg bg-secondary/80 border border-border text-xs text-muted-foreground select-none"
        >
          <FolderOpen className="h-3.5 w-3.5 text-primary" />
          <span className="hidden sm:inline">Index:</span>
          <span className="font-semibold text-foreground">{readyFilesCount} {readyFilesCount === 1 ? 'file' : 'files'}</span>
        </motion.div>

        {/* Settings button */}
        <button
          onClick={() => setSettingsOpen(true)}
          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
          title="App Settings"
        >
          <Settings className="h-4.5 w-4.5" />
        </button>
      </div>
    </header>
  )
}
