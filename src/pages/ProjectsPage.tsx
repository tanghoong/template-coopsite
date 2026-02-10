import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Calendar } from '@phosphor-icons/react'

const projects = [
  {
    title: 'E-Commerce Platform Redesign',
    client: 'Retail Corp',
    category: 'Web Development',
    year: '2024',
    description: 'Complete overhaul of online shopping experience resulting in 150% increase in conversion rates and improved user engagement.',
    results: ['150% conversion increase', '2x faster page load', '40% cart abandonment reduction'],
    image: 'linear-gradient(135deg, oklch(0.65 0.15 195) 0%, oklch(0.50 0.12 210) 100%)',
  },
  {
    title: 'Cloud Infrastructure Migration',
    client: 'Finance Solutions Inc',
    category: 'Cloud Services',
    year: '2024',
    description: 'Migrated legacy systems to modern cloud infrastructure with zero downtime and enhanced security measures.',
    results: ['99.99% uptime achieved', '60% cost reduction', 'Enhanced security compliance'],
    image: 'linear-gradient(135deg, oklch(0.45 0.01 250) 0%, oklch(0.30 0.05 250) 100%)',
  },
  {
    title: 'Mobile App Development',
    client: 'HealthTech Partners',
    category: 'Mobile',
    year: '2023',
    description: 'Native iOS and Android applications for healthcare management with HIPAA compliance and real-time sync.',
    results: ['100k+ downloads', '4.8 star rating', 'HIPAA certified'],
    image: 'linear-gradient(135deg, oklch(0.60 0.12 220) 0%, oklch(0.45 0.08 230) 100%)',
  },
  {
    title: 'Enterprise Dashboard System',
    client: 'Manufacturing Global',
    category: 'Analytics',
    year: '2023',
    description: 'Custom analytics dashboard providing real-time insights into manufacturing operations and supply chain.',
    results: ['Real-time data processing', '30% efficiency gain', 'Predictive analytics'],
    image: 'linear-gradient(135deg, oklch(0.70 0.14 160) 0%, oklch(0.55 0.10 180) 100%)',
  },
  {
    title: 'AI-Powered Customer Service',
    client: 'Tech Innovations Ltd',
    category: 'AI/ML',
    year: '2023',
    description: 'Implemented intelligent chatbot system reducing customer service costs while improving response times.',
    results: ['24/7 availability', '70% query automation', '90% satisfaction rate'],
    image: 'linear-gradient(135deg, oklch(0.55 0.10 270) 0%, oklch(0.40 0.08 290) 100%)',
  },
  {
    title: 'Cybersecurity Overhaul',
    client: 'SecureBank',
    category: 'Security',
    year: '2022',
    description: 'Comprehensive security audit and implementation of enterprise-grade protection systems.',
    results: ['Zero breaches post-implementation', 'SOC 2 compliance', 'Multi-factor authentication'],
    image: 'linear-gradient(135deg, oklch(0.30 0.05 250) 0%, oklch(0.20 0.03 270) 100%)',
  },
]

export function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
              Our Projects
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Showcasing successful implementations and transformative solutions for our clients
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-background">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg hover:scale-[1.01] transition-all duration-200">
                <div className="h-48" style={{ background: project.image }} />
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                      <p className="text-sm text-muted-foreground">{project.client}</p>
                    </div>
                    <Badge variant="secondary" className="flex-shrink-0">
                      {project.category}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" weight="bold" />
                    <span>{project.year}</span>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {project.results.map((result, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="outline" className="w-full gap-2 mt-4">
                    View Case Study
                    <ArrowRight className="w-4 h-4" weight="bold" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-muted/50">
        <div className="container px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            Start Your Success Story
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Join our growing list of satisfied clients and let us help you achieve your business goals
          </p>
          <Button size="lg" className="gap-2 hover:gap-3 transition-all duration-200">
            Discuss Your Project
            <ArrowRight className="w-5 h-5" weight="bold" />
          </Button>
        </div>
      </section>
    </div>
  )
}
