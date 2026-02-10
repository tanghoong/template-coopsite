import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, ArrowLeft, Circle } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { Link } from 'react-router-dom'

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
    <div className="relative w-full h-[320px] md:h-[500px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            'absolute inset-0 transition-opacity duration-500',
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          )}
          style={{ background: slide.background }}
        >
          <div className="container h-full flex items-center px-3 md:px-4">
            <div className="max-w-2xl space-y-2.5 md:space-y-5">
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-tight">
                {slide.title}
              </h1>
              <p className="text-sm md:text-lg text-white/90 leading-snug md:leading-relaxed">
                {slide.slogan}
              </p>
              <div className="flex gap-2.5">
                <Link to={slide.ctaLink}>
                  <Button
                    size="default"
                    variant="secondary"
                    className="gap-2 hover:gap-3 transition-all duration-200 h-9 md:h-11 px-4 md:px-5 text-sm"
                  >
                    {slide.ctaText}
                    <ArrowRight className="w-4 h-4" weight="bold" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-3 md:bottom-5 left-0 right-0 flex items-center justify-between px-2 md:px-4">
        <button
          onClick={prevSlide}
          className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 flex items-center justify-center text-white"
          aria-label="Previous slide"
        >
          <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" weight="bold" />
        </button>

        <div className="flex gap-1.5 md:gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="group"
              aria-label={`Go to slide ${index + 1}`}
            >
              <Circle
                className={cn(
                  'w-1.5 h-1.5 md:w-2.5 md:h-2.5 transition-all duration-200',
                  index === currentSlide ? 'text-white' : 'text-white/40'
                )}
                weight={index === currentSlide ? 'fill' : 'regular'}
              />
            </button>
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 flex items-center justify-center text-white"
          aria-label="Next slide"
        >
          <ArrowRight className="w-4 h-4 md:w-5 md:h-5" weight="bold" />
        </button>
      </div>
    </div>
  )
}
