'use client'

import { useEffect, useState } from 'react'
import { useMounted } from '@/hooks/use-mounted'
import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import CompetenciesSection from '@/components/competencies-section'
import ProjectsSection from '@/components/projects-section'
import WritingSection from '@/components/writing-section'
import Footer from '@/components/footer'

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero')
  const mounted = useMounted()

  useEffect(() => {
    if (!mounted) return

    const handleScroll = () => {
      const sections = ['hero', 'competencies', 'projects', 'writing']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom > 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    handleScroll() // Set initial active section on mount
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [mounted])

  return (
    <div className="bg-background min-h-screen">
      <Navigation activeSection={activeSection} />
      <main>
        <Hero />
        <CompetenciesSection />
        <ProjectsSection />
        <WritingSection />
        <Footer />
      </main>
    </div>
  )
}
