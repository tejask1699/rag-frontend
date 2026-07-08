'use client'

import React from 'react'
import { FileCard } from './FileCard'
import { FileItem } from '@/lib/app-context'
import { Folder, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface UploadedFilesProps {
  files: FileItem[]
  onDelete: (id: string) => void
}

export function UploadedFiles({ files, onDelete }: UploadedFilesProps) {
  const readyFiles = files.filter(f => f.status === 'completed')

  return (
    <div className="w-full space-y-4">
      {/* List Header */}
      <div className="flex items-center justify-between px-1 select-none">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
          <Folder className="h-4.5 w-4.5 text-primary shrink-0" />
          <span>Indexed Documents</span>
          <span className="px-2 py-0.5 text-xxs font-bold bg-secondary text-foreground rounded-full border border-border">
            {readyFiles.length} / {files.length} Ready
          </span>
        </h3>
      </div>

      {/* Grid List */}
      {files.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-border/80 rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-3 bg-card/40 backdrop-blur-xs select-none"
        >
          <div className="h-10 w-10 rounded-xl bg-secondary border border-border flex items-center justify-center text-muted-foreground">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-foreground">No documents in knowledge base</h4>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto leading-relaxed">
              Drag & drop files above to parse and index them. Once processed, they can be searched during chats.
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          <AnimatePresence mode="popLayout">
            {files.map((file) => (
              <FileCard
                key={file.id}
                id={file.id}
                name={file.name}
                size={file.size}
                uploadDate={file.uploadDate}
                status={file.status}
                onDelete={onDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
