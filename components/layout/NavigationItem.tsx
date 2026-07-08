'use client'

import Link from 'next/link'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface NavigationItemProps {
  label: string
  href: string
  icon: LucideIcon
  isActive?: boolean
  isCollapsed?: boolean
  onClick?: () => void
  badge?: string | number
}

export function NavigationItem({
  label,
  href,
  icon: Icon,
  isActive = false,
  isCollapsed = false,
  onClick,
  badge,
}: NavigationItemProps) {
  return (
    <Link href={href} onClick={onClick} className="block w-full">
      <div
        className={cn(
          "group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer select-none",
          isActive
            ? "text-primary-foreground bg-primary/95 shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent"
        )}
      >
        {isActive && (
          <motion.div
            layoutId="active-indicator"
            className="absolute left-0 w-1 h-5 bg-foreground rounded-r-md"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}

        <Icon className={cn("h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-105", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />

        {!isCollapsed && (
          <motion.span
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -5 }}
            className="truncate flex-1"
          >
            {label}
          </motion.span>
        )}

        {badge && !isCollapsed && (
          <span
            className={cn(
              "px-1.5 py-0.5 text-[10px] font-semibold rounded-full",
              isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
            )}
          >
            {badge}
          </span>
        )}

        {isCollapsed && (
          <div className="absolute left-14 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 bg-popover text-popover-foreground border border-border text-xs px-2.5 py-1.5 rounded-md shadow-md z-50 whitespace-nowrap">
            {label}
            {badge && <span className="ml-1.5 px-1 py-0.2 bg-muted rounded text-[10px]">{badge}</span>}
          </div>
        )}
      </div>
    </Link>
  )
}
