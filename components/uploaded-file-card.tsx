'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { File, Loader2, Trash2, X } from 'lucide-react'

interface UploadedFileCardProps {
  id: string
  name: string
  size: number
  status?: 'uploading' | 'processing' | 'completed' | 'error'
  onDelete?: (id: string) => void
}

export function UploadedFileCard({
  id,
  name,
  size,
  status = 'completed',
  onDelete,
}: UploadedFileCardProps) {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const getStatusBadge = () => {
    switch (status) {
      case 'uploading':
        return (
          <Badge variant="outline" className="gap-1">
            <Loader2 className="h-3 w-3 animate-spin" />
            Uploading
          </Badge>
        )
      case 'processing':
        return (
          <Badge variant="outline" className="gap-1">
            <Loader2 className="h-3 w-3 animate-spin" />
            Processing
          </Badge>
        )
      case 'completed':
        return <Badge variant="secondary" className="bg-accent/20">Ready</Badge>
      case 'error':
        return <Badge variant="destructive">Error</Badge>
      default:
        return null
    }
  }

  return (
    <Card className="p-4 flex items-start gap-3">
      <File className="h-8 w-8 text-muted-foreground flex-shrink-0 mt-0.5" />
      
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{name}</p>
        <p className="text-xs text-muted-foreground">{formatFileSize(size)}</p>
        <div className="mt-2">
          {getStatusBadge()}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete?.(id)}
        className="h-8 w-8 flex-shrink-0 hover:bg-destructive/10 hover:text-destructive"
        disabled={status === 'uploading' || status === 'processing'}
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Delete file</span>
      </Button>
    </Card>
  )
}
