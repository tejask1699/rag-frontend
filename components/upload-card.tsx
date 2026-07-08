'use client'

import { Card } from '@/components/ui/card'
import { Upload } from 'lucide-react'
import { useRef } from 'react'

interface UploadCardProps {
  onFilesSelected?: (files: File[]) => void
}

export function UploadCard({ onFilesSelected }: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.classList.add('border-primary', 'bg-primary/5')
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.classList.remove('border-primary', 'bg-primary/5')
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.classList.remove('border-primary', 'bg-primary/5')
    
    const files = Array.from(e.dataTransfer.files)
    onFilesSelected?.(files)
  }

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    onFilesSelected?.(files)
  }

  return (
    <Card
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className="cursor-pointer p-8 text-center border-2 border-dashed border-border hover:border-primary transition-colors hover:bg-primary/5"
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileChange}
        accept=".pdf,.txt,.doc,.docx,.xlsx"
      />
      
      <div className="flex flex-col items-center gap-2">
        <Upload className="h-8 w-8 text-muted-foreground" />
        <div>
          <h3 className="font-semibold text-sm">Drop files here or click to browse</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Supports PDF, TXT, DOC, DOCX, XLSX
          </p>
        </div>
      </div>
    </Card>
  )
}
