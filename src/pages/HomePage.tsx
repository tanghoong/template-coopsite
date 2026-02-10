import { HeroSlider } from '@/components/home/HeroSlider'
import { FeaturesSection } from '@/components/home/FeaturesSection'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSlider />
      
      <FeaturesSection />

      <section className="py-8 md:py-12 bg-muted/50">
        <div className="container px-3 md:px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
                Empowering Businesses Since 2024
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                We are committed to delivering exceptional solutions that drive growth and innovation. 
                Our team of experts combines industry knowledge with cutting-edge technology to help 
                businesses achieve their goals.
              </p>
              <Link to="/about">
                <Button size="default" className="gap-2 hover:gap-3 transition-all duration-200">
                  Learn About Us
                  <ArrowRight className="w-4 h-4" weight="bold" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">500+</div>
                  <div className="text-xs text-muted-foreground">Clients Served</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">98%</div>
                  <div className="text-xs text-muted-foreground">Satisfaction Rate</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">50+</div>
                  <div className="text-xs text-muted-foreground">Team Members</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">24/7</div>
                  <div className="text-xs text-muted-foreground">Support Available</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-primary text-primary-foreground">
        <div className="container px-3 md:px-4 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-sm md:text-base text-primary-foreground/90 mb-5 max-w-xl mx-auto">
            Contact us today to learn how we can help transform your business with our innovative solutions
          </p>
          <Link to="/contact">
            <Button size="default" variant="secondary" className="gap-2 hover:gap-3 transition-all duration-200">
              Contact Us
              <ArrowRight className="w-4 h-4" weight="bold" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
