import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, ArrowLeft, Circle } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface Slide {
  title: string
  slogan: string
  ctaText: string
  ctaLink: string
  background: string
}

const slides: Slide[] = [
  {
    title: 'Welcome to Excellence',
    slogan: 'Transforming businesses through innovative solutions and strategic partnerships',
    ctaText: 'Learn More',
    ctaLink: '/about',
    background: 'linear-gradient(135deg, oklch(0.30 0.05 250) 0%, oklch(0.45 0.08 230) 100%)',
  },
  {
    title: 'Our Products',
    slogan: 'Cutting-edge technology designed to meet your business needs',
    ctaText: 'Explore Products',
    ctaLink: '/products',
    background: 'linear-gradient(135deg, oklch(0.65 0.15 195) 0%, oklch(0.50 0.12 210) 100%)',
  },
  {
    title: 'Expert Services',
    slogan: 'Professional solutions tailored to your unique requirements',
    ctaText: 'View Services',
    ctaLink: '/services',
    background: 'linear-gradient(135deg, oklch(0.45 0.01 250) 0%, oklch(0.30 0.05 250) 100%)',
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            'absolute inset-0 transition-opacity duration-500',
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          )}
          style={{ background: slide.background }}
        >
          <div className="container h-full flex items-center px-4 md:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6 md:space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-tight">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-white/90 leading-relaxed max-w-2xl">
                {slide.slogan}
              </p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 hover:gap-3 transition-all duration-200 text-base md:text-lg h-12 md:h-14 px-6 md:px-8"
                  onClick={() => window.location.href = slide.ctaLink}
                >
                  {slide.ctaText}
                  <ArrowRight className="w-5 h-5" weight="bold" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 flex items-center justify-center text-white"
        aria-label="Previous slide"
      >
        <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" weight="bold" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 flex items-center justify-center text-white"
        aria-label="Next slide"
      >
        <ArrowRight className="w-5 h-5 md:w-6 md:h-6" weight="bold" />
      </button>

      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group"
            aria-label={`Go to slide ${index + 1}`}
          >
            <Circle
              className={cn(
                'w-2.5 h-2.5 md:w-3 md:h-3 transition-all duration-200',
                index === currentSlide ? 'text-white' : 'text-white/40'
              )}
              weight={index === currentSlide ? 'fill' : 'regular'}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
