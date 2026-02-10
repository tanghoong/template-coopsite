import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Package, Cpu, CloudArrowUp, DeviceMobile } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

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
      <section className="py-8 md:py-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-3 md:px-4">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
              Our Products
            </h1>
            <p className="text-sm md:text-base text-primary-foreground/90">
              Innovative solutions designed to accelerate your business growth and digital transformation
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-background">
        <div className="container px-3 md:px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {products.map((product, index) => {
              const Icon = product.icon
              return (
                <Card key={index} className="flex flex-col hover:shadow-lg hover:scale-[1.01] transition-all duration-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-accent" weight="bold" />
                      </div>
                      <Badge variant="secondary" className="text-xs">{product.category}</Badge>
                    </div>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col pt-0">
                    <p className="text-sm text-muted-foreground mb-4">
                      {product.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-xs mb-2">Key Features:</h4>
                      <ul className="space-y-1.5">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-3 border-t flex items-center justify-between">
                      <span className="font-semibold text-sm">{product.price}</span>
                      <Button size="sm" className="gap-1.5 h-8">
                        Learn More
                        <ArrowRight className="w-3.5 h-3.5" weight="bold" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-muted/50">
        <div className="container px-3 md:px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">
            Need a Custom Solution?
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mb-5 max-w-xl mx-auto">
            Our team can build tailored products that perfectly match your unique business requirements
          </p>
          <Link to="/contact">
            <Button size="default" className="gap-2 hover:gap-3 transition-all duration-200">
              Contact Sales
              <ArrowRight className="w-4 h-4" weight="bold" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
