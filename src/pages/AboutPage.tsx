import { Card, CardContent } from '@/components/ui/card'
import { Target, Lightbulb, Heart, CheckCircle } from '@phosphor-icons/react'

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To empower businesses with innovative solutions that drive sustainable growth and success.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We constantly explore new technologies and methodologies to stay ahead of the curve.',
  },
  {
    icon: Heart,
    title: 'Client Focus',
    description: 'Our clients success is our success. We prioritize their needs in everything we do.',
  },
  {
    icon: CheckCircle,
    title: 'Excellence',
    description: 'We maintain the highest standards of quality in our products and services.',
  },
]

export function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
              About Us
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Building the future of business through innovative solutions and dedicated partnerships
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-background">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Who We Are</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded on the principle of excellence, we are a team of passionate professionals dedicated 
                to transforming businesses through technology. With years of combined experience across 
                various industries, we bring a unique perspective to every project we undertake.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our approach combines cutting-edge technology with proven business strategies to deliver 
                solutions that not only meet but exceed our clients expectations. We believe in building 
                long-term partnerships based on trust, transparency, and tangible results.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                What started as a small team with a big vision has grown into a leading provider of 
                business solutions. Our journey has been marked by continuous learning, adaptation, 
                and an unwavering commitment to our clients success.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, we serve clients across multiple industries, helping them navigate the complexities 
                of modern business and achieve their strategic objectives. Every success story we create 
                reinforces our commitment to excellence and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-muted/50">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-accent" weight="bold" />
                    </div>
                    <h3 className="text-xl font-semibold">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
