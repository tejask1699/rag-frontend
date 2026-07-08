'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, HelpCircle, FileText, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  onSuggestionClick: (suggestion: string) => void
}

const SUGGESTIONS = [
  {
    title: 'Financial Health Summarizer',
    desc: 'Summarize Q4 revenue breakdowns and operating margins.',
    prompt: 'Summarize the revenue breakdown and operating margins from the Q4 financials.',
    icon: Sparkles,
    color: 'from-blue-500/10 to-indigo-500/10 hover:border-blue-500/30 text-blue-500',
  },
  {
    title: 'Liability Agreement Check',
    desc: 'List the termination clauses and liability limits.',
    prompt: 'What are the liability limits and termination conditions mentioned in the agreement?',
    icon: HelpCircle,
    color: 'from-purple-500/10 to-fuchsia-500/10 hover:border-purple-500/30 text-purple-500',
  },
  {
    title: 'Key Takeaways & Summary',
    desc: 'Provide a bulleted list of milestones and risk factors.',
    prompt: 'Give me a brief summary of the main milestones, risk factors, and next steps outlined in the document.',
    icon: FileText,
    color: 'from-pink-500/10 to-rose-500/10 hover:border-pink-500/30 text-rose-500',
  },
]

export function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 max-w-3xl mx-auto z-10 text-center select-none">
      {/* Sparkle badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-linear-to-r from-primary/10 to-violet-500/10 text-xs font-semibold text-primary border border-primary/15"
      >
        <Sparkles className="h-3.5 w-3.5" />
        Intelligent RAG Assistant
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold tracking-tight mb-3 text-foreground leading-tight"
      >
        Ask your documents <br />
        <span className="bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
          anything
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-sm md:text-base text-muted-foreground max-w-lg mb-10 leading-relaxed"
      >
        Upload PDFs, DOCX, TXT, or Markdown files and chat with your private, secure knowledge base in real-time.
      </motion.p>

      {/* Suggestions Container */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
        {SUGGESTIONS.map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
              onClick={() => onSuggestionClick(item.prompt)}
              className={cn(
                "group text-left p-4.5 rounded-2xl border border-border bg-card/65 backdrop-blur-sm cursor-pointer hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-36 relative overflow-hidden shadow-xs",
                item.color
              )}
            >
              {/* Radial gradient hover glow */}
              <div className="absolute inset-0 bg-radial from-transparent via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-background/50 border border-border/30">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-foreground" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-[10.5px] text-muted-foreground leading-normal line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
