import { useState, useRef } from 'react'

const newsItems = [
  { text: 'Welcome to our new corporate website template', link: '/about' },
  { text: 'Now featuring mobile-first responsive design', link: '/components' },
  { text: 'Built with React, TypeScript, and Tailwind CSS', link: '/products' },
  { text: 'Fully customizable and production-ready', link: '/services' },
  { text: 'Contact us for enterprise solutions', link: '/contact' },
]

export function NewsTicker() {
  const [isPaused, setIsPaused] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const startXRef = useRef(0)
  const currentOffsetRef = useRef(0)

  const handleMouseEnter = () => {
    setIsPaused(true)
  }

  const handleMouseLeave = () => {
    setIsPaused(false)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    if (scrollerRef.current) {
      const computedStyle = window.getComputedStyle(scrollerRef.current)
      const matrix = new WebKitCSSMatrix(computedStyle.transform)
      const currentTranslateX = matrix.m41
      currentOffsetRef.current = currentTranslateX
    }
    setIsDragging(true)
    setIsPaused(true)
    startXRef.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    const currentX = e.touches[0].clientX
    const diff = currentX - startXRef.current
    setDragOffset(currentOffsetRef.current + diff)
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
    setDragOffset(0)
    setIsPaused(false)
  }

  return (
    <div 
      className="bg-accent text-accent-foreground overflow-hidden border-b select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative flex h-10 md:h-12 items-center">
        <div 
          ref={scrollerRef}
          className="flex gap-6 whitespace-nowrap animate-scroll"
          style={{
            animationPlayState: isPaused ? 'paused' : 'running',
            transform: isDragging ? `translateX(${dragOffset}px)` : undefined,
          }}
        >
          {[...newsItems, ...newsItems, ...newsItems].map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <a 
                href={item.link}
                className="text-xs font-medium hover:underline hover:opacity-80 transition-opacity cursor-pointer"
                onClick={(e) => {
                  e.preventDefault()
                  window.location.href = item.link
                }}
              >
                {item.text}
              </a>
              <span className="text-accent-foreground/40">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
