'use client'

import React from 'react'
import { FileText, ExternalLink, Percent } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SourceCardProps {
  fileName: string
  page: number
  snippet: string
  match: number
}

export function SourceCard({ fileName, page, snippet, match }: SourceCardProps) {
  return (
    <div className="bg-card hover:bg-secondary/40 border border-border hover:border-primary/20 p-3.5 rounded-xl transition-all duration-200 flex flex-col gap-2 relative overflow-hidden group shadow-xs">
      {/* Top row metadata */}
      <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground border-b border-border/40 pb-1.5 shrink-0 select-none">
        <div className="flex items-center gap-1.5 text-foreground truncate max-w-[70%]">
          <FileText className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="truncate">{fileName}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span>Page {page}</span>
          <span className="h-3 w-px bg-border/60" />
          <span className="inline-flex items-center text-primary font-bold">
            {match}% Match
          </span>
        </div>
      </div>

      {/* Snippet quote */}
      <div className="text-[11.5px] leading-relaxed text-muted-foreground/90 font-mono bg-background/50 border border-border/30 rounded-lg p-2.5 max-h-24 overflow-y-auto break-words select-text">
        &ldquo;{snippet}&rdquo;
      </div>
    </div>
  )
}
