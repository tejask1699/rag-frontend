'use client'

import React from 'react'
import { Sidebar } from './layout/Sidebar'
import { useApp } from '@/lib/app-context'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Settings, Sparkles, Sliders } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const { isSettingsOpen, setSettingsOpen, settings, updateSettings } = useApp()

  const models = [
    { id: 'gpt-4o', name: 'GPT-4o', provider: 'OpenAI', desc: 'Fast, highly intelligent multimodality' },
    { id: 'claude-3-5', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', desc: 'Exceptional reasoning and detailed writing' },
    { id: 'gemini-1-5', name: 'Gemini 1.5 Pro', provider: 'Google', desc: 'Vast context capacity and rapid analysis' },
    { id: 'cursor-fast', name: 'Cursor Fast', provider: 'Cursor', desc: 'Code optimization and fast completions' }
  ] as const

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Redesigned collapsible Sidebar */}
      <Sidebar />

      {/* Main Viewport */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative">
        {children}
      </main>

      {/* Application Settings Modal Overlay */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSettingsOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl p-6 overflow-hidden flex flex-col z-50"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-primary/10 text-primary border border-primary/15">
                    <Settings className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-foreground">Workspace Settings</h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Customize chat intelligence and prompts</p>
                  </div>
                </div>
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                  title="Close settings"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Form Content */}
              <div className="space-y-4 text-xs">
                {/* Model selection */}
                <div className="space-y-2">
                  <label className="font-bold text-foreground uppercase tracking-wider text-[10px] text-muted-foreground">AI Inference Model</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {models.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => updateSettings({ model: m.id })}
                        className={cn(
                          "p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between h-20 bg-card select-none",
                          settings.model === m.id
                            ? "border-primary bg-primary/5 ring-2 ring-primary/10"
                            : "border-border hover:border-foreground/20 hover:bg-sidebar-accent/50"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-foreground">{m.name}</span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-muted text-muted-foreground font-semibold uppercase">{m.provider}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground leading-normal mt-1.5 line-clamp-2">{m.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Slider: Temperature */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-foreground uppercase tracking-wider text-[10px] text-muted-foreground flex items-center gap-1">
                      <Sliders className="h-3.5 w-3.5" />
                      Temperature
                    </label>
                    <span className="font-mono font-bold text-primary bg-primary/10 px-1.5 py-0.2 rounded text-[10px]">
                      {settings.temperature}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={settings.temperature}
                    onChange={(e) => updateSettings({ temperature: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                    <span>Precise (0.0)</span>
                    <span>Balanced (0.5)</span>
                    <span>Creative (1.0)</span>
                  </div>
                </div>

                {/* Textarea: System Prompt */}
                <div className="space-y-2 pt-2">
                  <label className="font-bold text-foreground uppercase tracking-wider text-[10px] text-muted-foreground">Instructions (System Prompt)</label>
                  <textarea
                    rows={3}
                    value={settings.systemPrompt}
                    onChange={(e) => updateSettings({ systemPrompt: e.target.value })}
                    className="w-full bg-transparent border border-border focus:border-primary rounded-xl p-3 text-xs outline-none placeholder:text-muted-foreground leading-relaxed resize-none"
                    placeholder="Enter instructions for the AI..."
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-border pt-4 mt-5 flex justify-end gap-2">
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="px-4 py-2 text-xs font-bold bg-primary hover:opacity-95 text-primary-foreground rounded-xl cursor-pointer shadow-md shadow-primary/20"
                >
                  Save & Apply
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
