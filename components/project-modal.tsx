'use client'

import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  problemStatement: string
  solution: string
  codeSnippet?: string
  metrics?: Array<{
    label: string
    value: string
  }>
}

export default function ProjectModal({
  isOpen,
  onClose,
  title,
  problemStatement,
  solution,
  codeSnippet,
  metrics,
}: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-border bg-background">
        {/* Close button */}
        <button
          onClick={onClose}
          className="sticky top-0 right-0 z-10 float-right p-4 hover:text-accent transition-colors"
          aria-label="Close modal"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Content */}
        <div className="space-y-8 p-8 md:p-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {title}
            </h2>
            <p className="text-sm text-accent font-medium">Deep-Dive Writeup</p>
          </div>

          {/* Problem Statement */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-bold">
                1
              </span>
              Problem Statement
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {problemStatement}
            </p>
          </div>

          {/* Engineering Solution */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-bold">
                2
              </span>
              Engineering Solution
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {solution}
            </p>
          </div>

          {/* Code Snippet */}
          {codeSnippet && (
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-bold">
                  3
                </span>
                Key Implementation
              </h3>
              <pre className="overflow-x-auto rounded-lg bg-card p-4 border border-border text-sm text-muted-foreground">
                <code>{codeSnippet}</code>
              </pre>
            </div>
          )}

          {/* Metrics */}
          {metrics && metrics.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-bold">
                  4
                </span>
                Performance Metrics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-border bg-card/50 p-4"
                  >
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      {metric.label}
                    </p>
                    <p className="text-lg font-bold text-accent">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
