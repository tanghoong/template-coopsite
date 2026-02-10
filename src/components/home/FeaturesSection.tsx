import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle, Lightning, Shield, ChartLine, Users, Globe } from '@phosphor-icons/react'

const features = [
  {
    icon: Lightning,
    title: 'Fast Performance',
    description: 'Optimized for speed and efficiency with modern web technologies and best practices.',
  },
  {
    icon: Shield,
    title: 'Secure Solutions',
    description: 'Enterprise-grade security measures to protect your business and customer data.',
  },
  {
    icon: ChartLine,
    title: 'Scalable Growth',
    description: 'Built to grow with your business, from startup to enterprise scale.',
  },
  {
    icon: Users,
    title: 'Expert Support',
    description: 'Dedicated team of professionals ready to assist you at every step.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Expand your business worldwide with our international infrastructure.',
  },
  {
    icon: CheckCircle,
    title: 'Proven Results',
    description: 'Track record of successful implementations across diverse industries.',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-6 md:py-12 bg-background">
      <div className="container px-3 md:px-4">
        <div className="max-w-2xl mx-auto text-center mb-5 md:mb-10">
          <h2 className="text-xl md:text-3xl font-semibold tracking-tight mb-1.5 md:mb-2">
            Why Choose Us
          </h2>
          <p className="text-xs md:text-base text-muted-foreground">
            Discover the advantages that set us apart and drive success for our clients
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-lg hover:scale-[1.02] transition-all duration-200 border-border h-full flex flex-col"
              >
                <CardContent className="p-3 md:p-4 space-y-1.5 md:space-y-2 flex-1 flex flex-col">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-200">
                    <Icon className="w-4.5 h-4.5 md:w-5 md:h-5 text-foreground group-hover:text-accent-foreground" weight="bold" />
                  </div>
                  <h3 className="text-sm md:text-base font-semibold">{feature.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-snug flex-1">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
