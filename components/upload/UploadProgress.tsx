'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FileUp, Loader2 } from 'lucide-react'

interface UploadProgressProps {
  fileName: string
  progress: number
  status: 'uploading' | 'processing' | 'completed' | 'error'
}

export function UploadProgress({ fileName, progress, status }: UploadProgressProps) {
  const getStatusText = () => {
    switch (status) {
      case 'uploading':
        return `Uploading... ${progress}%`
      case 'processing':
        return 'Analyzing and extracting text...'
      case 'completed':
        return 'Index compilation complete!'
      case 'error':
        return 'Indexing failed.'
      default:
        return ''
    }
  }

  return (
    <div className="bg-card border border-border p-4 rounded-xl flex flex-col gap-2.5 shadow-xs">
      <div className="flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-2 truncate max-w-[70%] text-foreground">
          <FileUp className="h-4 w-4 text-primary shrink-0 animate-bounce" />
          <span className="truncate">{fileName}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          {status === 'processing' && <Loader2 className="h-3 w-3 animate-spin text-primary" />}
          <span>{getStatusText()}</span>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden relative">
        <motion.div
          className="h-full bg-linear-to-r from-primary to-violet-500 rounded-full"
          initial={{ width: 0 }}
          animate={{
            width: status === 'processing' ? '90%' : `${progress}%`,
            backgroundColor: status === 'error' ? '#ef4444' : undefined
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
