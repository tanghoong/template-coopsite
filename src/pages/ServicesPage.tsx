import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Wrench, Code, ChartBar, Headset, CloudCheck, ShieldCheck } from '@phosphor-icons/react'

const services = [
  {
    icon: Code,
    title: 'Custom Development',
    description: 'Tailored software solutions built from the ground up to match your exact specifications and business processes.',
    features: [
      'Full-stack development',
      'API design and integration',
      'Database architecture',
      'Quality assurance testing',
    ],
  },
  {
    icon: CloudCheck,
    title: 'Cloud Migration',
    description: 'Seamlessly transition your infrastructure to the cloud with minimal downtime and maximum security.',
    features: [
      'Infrastructure assessment',
      'Migration planning',
      'Data transfer and validation',
      'Post-migration optimization',
    ],
  },
  {
    icon: Headset,
    title: 'Consulting Services',
    description: 'Expert guidance on technology strategy, digital transformation, and business optimization.',
    features: [
      'Technology assessment',
      'Strategic planning',
      'Process optimization',
      'Best practices implementation',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Security Audit',
    description: 'Comprehensive security evaluation to identify vulnerabilities and strengthen your digital defenses.',
    features: [
      'Penetration testing',
      'Code review',
      'Compliance assessment',
      'Security recommendations',
    ],
  },
  {
    icon: ChartBar,
    title: 'Analytics & Insights',
    description: 'Transform your data into actionable insights with advanced analytics and visualization tools.',
    features: [
      'Data pipeline setup',
      'Custom dashboards',
      'Predictive modeling',
      'Real-time reporting',
    ],
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description: 'Ongoing technical support and maintenance to ensure your systems run smoothly 24/7.',
    features: [
      'System monitoring',
      'Bug fixes and updates',
      'Performance optimization',
      'Emergency support',
    ],
  },
]

export function ServicesPage() {
  return (
    <div className="flex flex-col">
      <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Comprehensive solutions to support your business at every stage of growth
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-background">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="flex flex-col hover:shadow-lg hover:scale-[1.02] transition-all duration-200">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-accent" weight="bold" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.description}
                    </p>
                    
                    <div className="mb-6">
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto">
                      <Button variant="outline" className="w-full gap-2">
                        Learn More
                        <ArrowRight className="w-4 h-4" weight="bold" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            Let's Discuss Your Project
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Schedule a consultation with our experts to explore how we can help achieve your goals
          </p>
          <Button size="lg" variant="secondary" className="gap-2 hover:gap-3 transition-all duration-200">
            Get in Touch
            <ArrowRight className="w-5 h-5" weight="bold" />
          </Button>
        </div>
      </section>
    </div>
  )
}
