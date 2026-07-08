'use client'

import React from 'react'
import { motion } from 'framer-motion'

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Glow Blob 1 */}
      <motion.div
        className="absolute top-[10%] left-[20%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-linear-to-tr from-primary/8 to-violet-500/8 blur-[80px] md:blur-[120px]"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Glow Blob 2 */}
      <motion.div
        className="absolute bottom-[15%] right-[15%] w-[300px] md:w-[450px] h-[300px] md:h-[450px] rounded-full bg-linear-to-br from-indigo-500/5 to-fuchsia-500/5 blur-[80px] md:blur-[100px]"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Glow Blob 3 - Ambient Center Glow for empty states */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] rounded-full bg-linear-to-r from-primary/3 to-transparent blur-[130px] opacity-70" />
    </div>
  )
}
