'use client'

import React, { useState } from 'react'
import {
  FileText,
  FileSpreadsheet,
  FileUp,
  FileCode,
  Trash2,
  Eye,
  Loader2,
  X,
  Calendar,
  Layers,
  CheckCircle2
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FileCardProps {
  id: string
  name: string
  size: number
  uploadDate: string
  status: 'uploading' | 'processing' | 'completed' | 'error'
  onDelete: (id: string) => void
}

export function FileCard({
  id,
  name,
  size,
  uploadDate,
  status,
  onDelete
}: FileCardProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const getFileIcon = () => {
    const ext = name.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'xlsx':
      case 'xls':
      case 'csv':
        return <FileSpreadsheet className="h-6 w-6 text-emerald-500" />
      case 'md':
      case 'txt':
        return <FileCode className="h-6 w-6 text-amber-500" />
      case 'pdf':
        return <FileText className="h-6 w-6 text-rose-500" />
      default:
        return <FileText className="h-6 w-6 text-blue-500" />
    }
  }

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  const getStatusBadge = () => {
    switch (status) {
      case 'uploading':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/10 animate-pulse">
            <Loader2 className="h-2.5 w-2.5 animate-spin" />
            Uploading
          </span>
        )
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/10">
            <Loader2 className="h-2.5 w-2.5 animate-spin" />
            Vectorizing
          </span>
        )
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 border border-green-500/10">
            <CheckCircle2 className="h-2.5 w-2.5 text-green-500" />
            Indexed
          </span>
        )
      case 'error':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/10">
            Failed
          </span>
        )
    }
  }

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        className="group relative bg-card border border-border/80 hover:border-primary/20 hover:shadow-xs p-4.5 rounded-2xl flex items-start gap-4 transition-all duration-200"
      >
        {/* File icon with hover background glow */}
        <div className="h-11 w-11 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0">
          {getFileIcon()}
        </div>

        {/* Metadata info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-sm text-foreground truncate pr-16 group-hover:text-primary transition-colors">
            {name}
          </h4>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2 text-[11px] text-muted-foreground font-medium">
            <span>{formatSize(size)}</span>
            <span className="h-2 w-px bg-border/60" />
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {uploadDate}
            </span>
            <span className="h-2 w-px bg-border/60" />
            <span>{getStatusBadge()}</span>
          </div>
        </div>

        {/* Action buttons (Absolute float / relative display) */}
        <div className="absolute right-4.5 top-1/2 -translate-y-1/2 flex items-center gap-1 shrink-0">
          {/* Preview button */}
          {status === 'completed' && (
            <button
              onClick={() => setIsPreviewOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors cursor-pointer"
              title="Preview document"
            >
              <Eye className="h-4.5 w-4.5" />
            </button>
          )}

          {/* Delete button */}
          <button
            onClick={() => onDelete(id)}
            disabled={status === 'uploading' || status === 'processing'}
            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            title="Delete document"
          >
            <Trash2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </motion.div>

      {/* Preview Dialog Modal */}
      <AnimatePresence>
        {isPreviewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPreviewOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl p-6 overflow-hidden flex flex-col max-h-[80vh] z-50"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between border-b border-border pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-secondary border border-border rounded-xl flex items-center justify-center">
                    {getFileIcon()}
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-foreground leading-tight">{name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Uploaded on {uploadDate} &bull; Size: {formatSize(size)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                  title="Close preview"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Modal content body (Preview text snippet) */}
              <div className="flex-1 overflow-y-auto space-y-4 font-sans text-sm leading-relaxed text-muted-foreground select-text pr-2">
                <div className="bg-secondary/40 border border-border/60 p-4 rounded-xl">
                  <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5 select-none">
                    <Layers className="h-3.5 w-3.5 text-primary" />
                    AI Vector Index Summary
                  </h4>
                  <p className="text-xs leading-normal">
                    This file is split into chunks of 500 characters with 10% overlap. Vector embeddings were compiled using the <code className="text-primary font-bold">text-embedding-3-small</code> model. Questions containing semantic similarities will reference paragraphs from this document.
                  </p>
                </div>

                <div className="space-y-4 text-xs font-mono bg-background/50 border border-border/30 rounded-xl p-4">
                  <div className="text-[10px] text-muted-foreground font-bold border-b border-border/40 pb-1.5 mb-2 flex justify-between select-none">
                    <span>CHUNK #1 &bull; PAGE 1</span>
                    <span className="text-green-500">READY</span>
                  </div>
                  <p className="text-foreground/95">
                    "Antigravity Operations guidelines state that system integrations expand baseline throughput capabilities by roughly 35%, scaling efficiency parameters significantly. This efficiency translates directly to minimized latency across our server clusters, reducing query times for end-users."
                  </p>

                  <div className="text-[10px] text-muted-foreground font-bold border-b border-border/40 pb-1.5 pt-4 mb-2 flex justify-between select-none">
                    <span>CHUNK #2 &bull; PAGE 2</span>
                    <span className="text-green-500">READY</span>
                  </div>
                  <p className="text-foreground/95">
                    "Furthermore, operational directives in Section 4 recommend maintaining schema synchronization scripts to avoid parsing mismatch hazards. Mismatches in database definitions can trigger database drops or unhandled exceptions under concurrency peak cycles."
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="border-t border-border pt-4 mt-4 flex justify-end gap-2">
                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="px-4 py-2 text-xs font-bold bg-secondary hover:bg-secondary/80 text-foreground border border-border rounded-xl cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
