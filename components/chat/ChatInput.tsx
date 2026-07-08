'use client'

import React, { useRef, useState, useEffect } from 'react'
import { Paperclip, Send, X, FileText, CornerDownLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

interface ChatInputProps {
  onSend: (message: string, attachedFileId?: string) => void
  disabled?: boolean
  availableFiles?: Array<{ id: string; name: string }>
}

export function ChatInput({ onSend, disabled = false, availableFiles = [] }: ChatInputProps) {
  const [message, setMessage] = useState('')
  const [attachedFile, setAttachedFile] = useState<{ id: string; name: string } | null>(null)
  const [showFileDropdown, setShowFileDropdown] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Auto-grow height logic
  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = 'auto'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`
  }, [message])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowFileDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSend = () => {
    if ((message.trim() || attachedFile) && !disabled) {
      onSend(message, attachedFile?.id)
      setMessage('')
      setAttachedFile(null)
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleAttachFile = (file: { id: string; name: string }) => {
    setAttachedFile(file)
    setShowFileDropdown(false)
    if (textareaRef.current) {
      textareaRef.current.focus()
    }
  }

  return (
    <div className="relative w-full max-w-3xl mx-auto z-20 px-4 md:px-0">
      {/* Attachment Selection Dropdown */}
      <AnimatePresence>
        {showFileDropdown && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-[calc(100%+8px)] left-4 md:left-0 bg-popover text-popover-foreground border border-border rounded-xl shadow-xl w-64 max-h-56 overflow-y-auto p-2 flex flex-col gap-1 z-50 backdrop-blur-md"
          >
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-2 py-1.5 border-b border-border mb-1">
              Select Context Document
            </div>
            {availableFiles.length === 0 ? (
              <div className="text-xs text-muted-foreground p-3 text-center">
                No indexed files. Go to Document Index page to upload.
              </div>
            ) : (
              availableFiles.map((file) => (
                <button
                  key={file.id}
                  onClick={() => handleAttachFile(file)}
                  className="flex items-center gap-2 w-full text-left text-xs px-2.5 py-2 rounded-lg hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="truncate flex-1">{file.name}</span>
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Form Frame */}
      <div className="bg-card border border-border focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 rounded-2xl p-2.5 flex flex-col gap-1.5 transition-all shadow-lg shadow-black/5 bg-card/85 backdrop-blur-md relative">
        
        {/* Attached file chip display inside search bar */}
        <AnimatePresence>
          {attachedFile && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 5 }}
              className="flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/20 text-xs px-3 py-1.5 rounded-xl self-start max-w-[280px]"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate font-medium">{attachedFile.name}</span>
              <button
                onClick={() => setAttachedFile(null)}
                className="p-0.5 hover:bg-primary/20 rounded-full shrink-0 cursor-pointer"
                title="Remove attachment"
              >
                <X className="h-3 w-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-end gap-2">
          {/* Paperclip attachment button */}
          <button
            onClick={() => setShowFileDropdown(!showFileDropdown)}
            disabled={disabled}
            className="h-10 w-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors shrink-0 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            title="Reference document"
          >
            <Paperclip className="h-4.5 w-4.5" />
          </button>

          {/* Text Area input */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={attachedFile ? "Ask a question about this document..." : "Ask your knowledge base anything..."}
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent border-0 ring-0 outline-none text-foreground text-sm resize-none py-2 px-1 placeholder:text-muted-foreground min-h-[2.5rem] max-h-[180px] leading-relaxed"
          />

          {/* Send Button */}
          <motion.button
            whileHover={message.trim() || attachedFile ? { scale: 1.05 } : {}}
            whileTap={message.trim() || attachedFile ? { scale: 0.95 } : {}}
            onClick={handleSend}
            disabled={(!message.trim() && !attachedFile) || disabled}
            className={cn(
              "h-10 w-10 flex items-center justify-center rounded-xl transition-all shrink-0 cursor-pointer shadow-sm",
              message.trim() || attachedFile
                ? "bg-primary text-primary-foreground hover:opacity-95 hover:shadow-md"
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-60"
            )}
            title="Send Message"
          >
            <Send className="h-4.5 w-4.5" />
          </motion.button>
        </div>
      </div>

      {/* Keyboard Hint Info */}
      <div className="text-[10px] text-muted-foreground/60 text-right mt-1.5 px-2 flex items-center justify-end gap-1 select-none">
        <span>Press</span>
        <span className="bg-secondary px-1 py-0.2 rounded border border-border font-mono font-medium">Enter</span>
        <span>to send,</span>
        <span className="bg-secondary px-1 py-0.2 rounded border border-border font-mono font-medium">Shift + Enter</span>
        <span>for new line</span>
      </div>
    </div>
  )
}
