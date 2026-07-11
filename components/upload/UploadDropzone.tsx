'use client'

import React, { useRef, useState } from 'react'
import { Upload, FileUp, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface UploadDropzoneProps {
  onFilesSelected: (files: File[]) => void
  maxSizeMB?: number
}

const ALLOWED_EXTENSIONS = ['.pdf', '.txt', '.csv', '.xlsx', '.xls', '.json']

export function UploadDropzone({ onFilesSelected, maxSizeMB = 10 }: UploadDropzoneProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true)
    } else if (e.type === "dragleave") {
      setIsDragActive(false)
    }
  }

  const validateFiles = (files: File[]): File[] => {
    setErrorMsg(null)
    const valid: File[] = []
    
    for (const file of files) {
      const extension = '.' + file.name.split('.').pop()?.toLowerCase()
      const sizeMB = file.size / (1024 * 1024)

      if (!ALLOWED_EXTENSIONS.includes(extension)) {
        setErrorMsg(`Format not supported: ${file.name}. Only PDF, DOCX, TXT, Markdown, and Excel are allowed.`)
        return []
      }

      if (sizeMB > maxSizeMB) {
        setErrorMsg(`File size exceeds limit: ${file.name} is too large. Max size allowed is ${maxSizeMB}MB.`)
        return []
      }

      valid.push(file)
    }

    return valid
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files)
      const validFiles = validateFiles(droppedFiles)
      if (validFiles.length > 0) {
        onFilesSelected(validFiles)
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFiles = Array.from(e.target.files)
      const validFiles = validateFiles(selectedFiles)
      if (validFiles.length > 0) {
        onFilesSelected(validFiles)
      }
    }
  }

  const onButtonClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="w-full select-none">
      <motion.div
        whileHover={{ scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
        className={cn(
          "cursor-pointer p-8 md:p-12 text-center border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 relative overflow-hidden bg-card/65 backdrop-blur-xs",
          isDragActive
            ? "border-primary bg-primary/5 ring-4 ring-primary/10"
            : "border-border hover:border-primary/60 hover:bg-sidebar-accent/30 shadow-xs"
        )}
      >
        {/* Dropzone core overlay glow */}
        {isDragActive && (
          <div className="absolute inset-0 bg-radial from-primary/3 to-transparent pointer-events-none" />
        )}

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          multiple
          onChange={handleFileChange}
          accept={ALLOWED_EXTENSIONS.join(',')}
        />

        <div className="flex flex-col items-center gap-3">
          {/* Animated upload icon */}
          <motion.div
            animate={isDragActive ? { y: [-5, 5, -5] } : {}}
            transition={isDragActive ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" } : {}}
            className={cn(
              "h-12 w-12 rounded-2xl flex items-center justify-center transition-colors border shadow-sm",
              isDragActive
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-secondary border-border text-muted-foreground"
            )}
          >
            <FileUp className="h-6 w-6" />
          </motion.div>

          <div className="space-y-1 md:space-y-1.5">
            <h3 className="font-bold text-sm md:text-base text-foreground">
              Drag & drop files here, or click to browse
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
              Upload PDF, DOCX, TXT, MD, or Excel. Max file size: <span className="font-semibold text-foreground/80">{maxSizeMB}MB</span>.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Inline error alerts */}
      {errorMsg && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 text-destructive text-xs rounded-xl font-medium"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </motion.div>
      )}
    </div>
  )
}
