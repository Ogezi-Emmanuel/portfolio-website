'use client'

import { Copy, Check, Code2, Briefcase, Globe, PenTool } from 'lucide-react'
import { useState } from 'react'

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const email = 'emmanuel@emmanuelogezi.cv'

  const copyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Code2,
      url: 'https://github.com/Ogezi-Emmanuel',
      label: 'GitHub',
    },
    {
      name: 'Medium',
      icon: PenTool,
      url: 'https://medium.com/@Emmysunday',
      label: 'Medium',
    },
    {
      name: 'LinkedIn',
      icon: Briefcase,
      url: 'https://www.linkedin.com/in/emmanuel-ogezi-2501932b6/',
      label: 'LinkedIn',
    },
    {
      name: 'Twitter',
      icon: Globe,
      url: 'https://x.com/Emmysuxess',
      label: 'Twitter / X',
    },
  ]

  return (
    <footer className="w-full bg-card/20 border-t border-border/40 px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Main footer content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Let&apos;s Connect
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Interested in collaborating on ML projects, security research, or discussing the intersection of mathematics and engineering?
            </p>
          </div>

          {/* Email section */}
          <div className="space-y-4">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Email
            </p>
            <button
              onClick={copyEmail}
              className="group flex items-center gap-3 rounded-lg bg-accent/10 border border-accent/20 px-6 py-4 hover:bg-accent/20 transition-all"
            >
              <span className="text-lg font-mono font-semibold text-accent">
                {email}
              </span>
              {copied ? (
                <Check className="h-5 w-5 text-accent" />
              ) : (
                <Copy className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
              )}
            </button>
            {copied && (
              <p className="text-sm text-accent font-medium">
                Email copied to clipboard
              </p>
            )}
          </div>

          {/* Social links */}
          <div className="space-y-4">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Social & Web3
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-lg bg-muted/50 border border-border px-4 py-2 text-sm font-medium hover:bg-accent/10 hover:border-accent/30 hover:text-accent transition-all"
                    title={link.label}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="hidden sm:inline">{link.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Emmanuel Ogezi. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Crafted with attention to detail. {/* Building intelligent systems. */}
          </p>
        </div>
      </div>
    </footer>
  )
}
