'use client'

import { useMounted } from '@/hooks/use-mounted'
import { useIntersectionObserver } from '@/hooks/use-intersection-observer'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export default function ScrollReveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: ScrollRevealProps) {
  const mounted = useMounted()
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px',
  })

  if (!mounted) {
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <Tag
      ref={ref as any}
      className={`transition-all duration-700 ease-out ${
        isIntersecting
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
