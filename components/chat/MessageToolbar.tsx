'use client'

import React, { useState } from 'react'
import { Copy, Check, RotateCw, BookOpen, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MessageToolbarProps {
  onCopy: () => void
  onRegenerate?: () => void
  onToggleSources?: () => void
  showSources?: boolean
  hasSources?: boolean
  sourcesCount?: number
}

export function MessageToolbar({
  onCopy,
  onRegenerate,
  onToggleSources,
  showSources = false,
  hasSources = false,
  sourcesCount = 0
}: MessageToolbarProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    onCopy()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-1.5 mt-2 text-[10.5px] font-semibold text-muted-foreground select-none">
      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1 px-2.5 py-1.2 rounded-lg hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
        title="Copy response"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-green-500" />
            <span className="text-green-500">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" />
            <span>Copy</span>
          </>
        )}
      </button>

      {/* Regenerate Button */}
      {onRegenerate && (
        <button
          onClick={onRegenerate}
          className="inline-flex items-center gap-1 px-2.5 py-1.2 rounded-lg hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
          title="Regenerate response"
        >
          <RotateCw className="h-3 w-3" />
          <span>Regenerate</span>
        </button>
      )}

      {/* Sources Toggle Button */}
      {hasSources && onToggleSources && (
        <button
          onClick={onToggleSources}
          className={cn(
            "inline-flex items-center gap-1 px-2.5 py-1.2 rounded-lg transition-colors cursor-pointer",
            showSources
              ? "bg-primary/10 text-primary hover:bg-primary/15"
              : "hover:bg-secondary hover:text-foreground"
          )}
          title="Show source documents"
        >
          <BookOpen className="h-3 w-3" />
          <span>Sources</span>
          <span className="px-1.5 py-0.2 text-[9px] bg-muted text-muted-foreground font-bold rounded-full group-hover:bg-primary/20">
            {sourcesCount}
          </span>
        </button>
      )}
    </div>
  )
}
