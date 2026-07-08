'use client'

import React, { useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Header } from '@/components/layout/Header'
import { UploadDropzone } from '@/components/upload/UploadDropzone'
import { UploadProgress } from '@/components/upload/UploadProgress'
import { UploadedFiles } from '@/components/upload/UploadedFiles'
import { AnimatedBackground } from '@/components/common/AnimatedBackground'
import { useApp, FileItem } from '@/lib/app-context'
import { AlertCircle, HelpCircle, Sparkles } from 'lucide-react'

export default function UploadPage() {
  const { files, setFiles } = useApp()
  const [activeUploads, setActiveUploads] = useState<FileItem[]>([])

  const handleFilesSelected = (selectedFiles: File[]) => {
    // 1. Map files to upload item structure
    const newUploads: FileItem[] = selectedFiles.map(file => ({
      id: `file-upload-${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'uploading',
      progress: 0
    }))

    // Add to active uploads queue
    setActiveUploads(prev => [...prev, ...newUploads])

    // 2. Simulate progress increments for each uploading file
    newUploads.forEach(upload => {
      let currentProgress = 0
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 15) + 8
        if (currentProgress >= 100) {
          currentProgress = 100
          clearInterval(interval)

          // Upgrade active upload status to processing
          setActiveUploads(prev =>
            prev.map(item => item.id === upload.id ? { ...item, progress: 100, status: 'processing' } : item)
          )

          // Trigger indexing delay simulation
          setTimeout(() => {
            // Remove from active uploading queue
            setActiveUploads(prev => prev.filter(item => item.id !== upload.id))

            // Add the fully indexed file to global context files list
            const completedItem: FileItem = {
              ...upload,
              status: 'completed',
              progress: 100
            }
            setFiles(prev => [completedItem, ...prev])
          }, 1800)

        } else {
          // Update progress
          setActiveUploads(prev =>
            prev.map(item => item.id === upload.id ? { ...item, progress: currentProgress } : item)
          )
        }
      }, 150)
    })
  }

  const handleDeleteFile = (id: string) => {
    if (confirm('Are you sure you want to remove this document from the knowledge base?')) {
      setFiles(prev => prev.filter(f => f.id !== id))
    }
  }

  return (
    <AppLayout>
      {/* Glow Backdrops */}
      <AnimatedBackground />

      {/* Header */}
      <Header
        title="Document Index"
        description="Index and vectorized knowledge articles for private semantic searches"
      />

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 z-10 select-none">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Dropzone Card */}
          <div className="space-y-2">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-1">
              Add New Knowledge Source
            </div>
            <UploadDropzone onFilesSelected={handleFilesSelected} maxSizeMB={10} />
          </div>

          {/* Active Uploading/Processing Progress items */}
          {activeUploads.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-1">
                Active Indexing Tasks ({activeUploads.length})
              </div>
              <div className="space-y-2.5">
                {activeUploads.map(upload => (
                  <UploadProgress
                    key={upload.id}
                    fileName={upload.name}
                    progress={upload.progress}
                    status={upload.status}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Index List */}
          <UploadedFiles
            files={files}
            onDelete={handleDeleteFile}
          />

          {/* Premium Info Panel */}
          <div className="bg-card border border-border/80 rounded-2xl p-4 text-[11px] text-muted-foreground leading-relaxed flex items-start gap-3 shadow-xs">
            <HelpCircle className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground mb-0.5">How Semantic Search Works</p>
              <p>
                Documents are parsed into clean paragraph slices, transformed into high-dimensional vector embeddings, and compiled in an isolated local database. Queries from the Chat section execute cosine-similarity checks, retrieving relevant paragraphs as references for the AI. No data leaves your secure workspace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
