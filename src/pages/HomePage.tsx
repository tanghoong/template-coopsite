import { HeroSlider } from '@/components/home/HeroSlider'
import { FeaturesSection } from '@/components/home/FeaturesSection'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight } from '@phosphor-icons/react'

export function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSlider />
      
      <FeaturesSection />

      <section className="py-12 md:py-16 lg:py-24 bg-muted/50">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
                Empowering Businesses Since 2024
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are committed to delivering exceptional solutions that drive growth and innovation. 
                Our team of experts combines industry knowledge with cutting-edge technology to help 
                businesses achieve their goals.
              </p>
              <Button size="lg" className="gap-2 hover:gap-3 transition-all duration-200">
                Learn About Us
                <ArrowRight className="w-5 h-5" weight="bold" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
                  <div className="text-sm text-muted-foreground">Clients Served</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Team Members</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contact us today to learn how we can help transform your business with our innovative solutions
          </p>
          <Button size="lg" variant="secondary" className="gap-2 hover:gap-3 transition-all duration-200">
            Contact Us
            <ArrowRight className="w-5 h-5" weight="bold" />
          </Button>
        </div>
      </section>
    </div>
  )
}
