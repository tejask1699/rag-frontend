'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface LoadingSpinnerProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function LoadingSpinner({ className, size = 'md' }: LoadingSpinnerProps) {
  const dotSizes = {
    sm: 'h-1.5 w-1.5',
    md: 'h-2 w-2',
    lg: 'h-3 w-3',
  }

  const containerVariants = {
    start: {
      transition: {
        staggerChildren: 0.15,
      },
    },
    end: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const dotVariants = {
    start: {
      y: '0%',
    },
    end: {
      y: '100%',
    },
  }

  const dotTransition = {
    duration: 0.5,
    repeat: Infinity,
    repeatType: 'reverse' as const,
    ease: 'easeInOut',
  }

  return (
    <div className={`flex items-center gap-1.5 py-1 ${className}`}>
      {/* Wave animation dots */}
      <motion.div
        className="flex items-center gap-1"
        variants={containerVariants}
        initial="start"
        animate="end"
      >
        <motion.span
          className={`${dotSizes[size]} rounded-full bg-primary shadow-xs shadow-primary/40`}
          variants={dotVariants}
          transition={dotTransition}
        />
        <motion.span
          className={`${dotSizes[size]} rounded-full bg-primary/70 shadow-xs shadow-primary/30`}
          variants={dotVariants}
          transition={dotTransition}
        />
        <motion.span
          className={`${dotSizes[size]} rounded-full bg-primary/40 shadow-xs shadow-primary/20`}
          variants={dotVariants}
          transition={dotTransition}
        />
      </motion.div>
    </div>
  )
}
