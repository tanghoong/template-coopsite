import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Package, Cpu, CloudArrowUp, DeviceMobile } from '@phosphor-icons/react'

const products = [
  {
    icon: Cpu,
    name: 'Enterprise Platform',
    category: 'Software',
    description: 'Comprehensive business management solution designed for large-scale operations with advanced analytics and automation.',
    features: ['Real-time Analytics', 'Custom Workflows', 'API Integration', 'Cloud-based'],
    price: 'Custom Pricing',
  },
  {
    icon: CloudArrowUp,
    name: 'Cloud Suite',
    category: 'Infrastructure',
    description: 'Scalable cloud infrastructure with enterprise-grade security and 99.9% uptime guarantee.',
    features: ['Auto-scaling', 'Data Backup', 'CDN Integration', 'Security Monitoring'],
    price: 'Starting at $499/mo',
  },
  {
    icon: DeviceMobile,
    name: 'Mobile Solutions',
    category: 'Applications',
    description: 'Native mobile applications for iOS and Android that seamlessly integrate with your business systems.',
    features: ['Cross-platform', 'Offline Support', 'Push Notifications', 'Biometric Auth'],
    price: 'Starting at $299/mo',
  },
  {
    icon: Package,
    name: 'Starter Package',
    category: 'Bundle',
    description: 'Perfect for small businesses looking to establish their digital presence with essential tools and support.',
    features: ['Website Builder', 'Email Marketing', 'Analytics Dashboard', 'Customer Support'],
    price: 'Starting at $99/mo',
  },
]

export function ProductsPage() {
  return (
    <div className="flex flex-col">
      <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
              Our Products
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Innovative solutions designed to accelerate your business growth and digital transformation
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-background">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {products.map((product, index) => {
              const Icon = product.icon
              return (
                <Card key={index} className="flex flex-col hover:shadow-lg hover:scale-[1.01] transition-all duration-200">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-accent" weight="bold" />
                      </div>
                      <Badge variant="secondary">{product.category}</Badge>
                    </div>
                    <CardTitle className="text-2xl">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {product.description}
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-sm mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-4 border-t flex items-center justify-between">
                      <span className="font-semibold text-lg">{product.price}</span>
                      <Button className="gap-2">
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

      <section className="py-12 md:py-16 lg:py-24 bg-muted/50">
        <div className="container px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Our team can build tailored products that perfectly match your unique business requirements
          </p>
          <Button size="lg" className="gap-2 hover:gap-3 transition-all duration-200">
            Contact Sales
            <ArrowRight className="w-5 h-5" weight="bold" />
          </Button>
        </div>
      </section>
    </div>
  )
}
