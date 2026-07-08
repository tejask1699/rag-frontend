'use client'

import { Button } from '@/components/ui/button'
import { FileUp, MessageSquare, Plus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from './theme-toggle'

export function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    {
      label: 'Chat',
      href: '/',
      icon: MessageSquare,
      active: pathname === '/',
    },
    {
      label: 'Upload',
      href: '/upload',
      icon: FileUp,
      active: pathname === '/upload',
    },
  ]

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <div className="h-8 w-8 bg-accent rounded-lg flex items-center justify-center">
            <MessageSquare className="h-4 w-4 text-accent-foreground" />
          </div>
          RAG Assistant
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 h-9"
        >
          <Plus className="h-4 w-4" />
          New Chat
        </Button>
        
        <div className="my-4 border-t border-border" />

        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href} className="block">
              <Button
                variant={item.active ? 'secondary' : 'ghost'}
                className="w-full justify-start gap-2 h-9"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <ThemeToggle />
        </div>
      </div>
    </aside>
  )
}
