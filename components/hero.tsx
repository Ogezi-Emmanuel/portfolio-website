'use client'

import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background px-6"
    >
      {/* Subtle background gradient accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-6xl space-y-12 py-20 fade-in flex flex-col md:flex-row items-center gap-12">
        {/* Hero Image */}
        <div className="flex-1 w-full">
          <img 
            src="/hero.jpeg" 
            alt="Emmanuel Ogezi" 
            className="w-full max-w-md mx-auto rounded-2xl object-cover shadow-lg shadow-accent/10"
          />
        </div>
        
        {/* Main headline */}
        <div className="flex-1 w-full space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
            Building intelligent systems & security sentinels.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Hands-on implementation of core mathematical principles. Building in public. 
            Machine Learning Engineer, Data Scientist, and researcher focused on real-world impact.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={() => scrollToSection('projects')}
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition-all hover:scale-105 active:scale-95"
          >
            View Projects
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <a
            href="mailto:emmanuel@emmanuelogezi.cv"
            className="group inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-8 py-3 text-base font-semibold text-foreground hover:bg-card/80 hover:border-accent/50 transition-all"
          >
            Contact Me
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
