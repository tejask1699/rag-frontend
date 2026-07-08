'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'glow'
}

export function GradientButton({
  children,
  className,
  variant = 'primary',
  disabled = false,
  ...props
}: GradientButtonProps) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.015, y: -0.5 } : {}}
      whileTap={!disabled ? { scale: 0.985, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      disabled={disabled}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer select-none overflow-hidden",
        
        variant === 'primary' && 
          "bg-linear-to-r from-primary to-violet-600 text-white shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 border border-primary/20",
        
        variant === 'secondary' && 
          "bg-secondary/90 hover:bg-secondary border border-border text-foreground hover:text-foreground/90 shadow-xs",
        
        variant === 'glow' && 
          "bg-linear-to-r from-indigo-500 via-primary to-purple-500 text-white shadow-xl hover:shadow-primary/30 active:scale-95",

        disabled && "opacity-50 pointer-events-none bg-muted text-muted-foreground shadow-none border-none",
        
        className
      )}
      {...props}
    >
      {/* Glow highlight for premium button style */}
      {variant === 'glow' && (
        <span className="absolute inset-0 w-full h-full bg-white/10 opacity-0 hover:opacity-100 transition-opacity" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  )
}
