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
    <section className="py-12 md:py-16 lg:py-24 bg-background">
      <div className="container px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Discover the advantages that set us apart and drive success for our clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-lg hover:scale-[1.02] transition-all duration-200 border-border"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-200">
                    <Icon className="w-6 h-6 text-accent group-hover:text-accent-foreground" weight="bold" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
