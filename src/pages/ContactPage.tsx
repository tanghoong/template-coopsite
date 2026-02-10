import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { MapPin, Phone, Envelope, Clock } from '@phosphor-icons/react'
import { toast } from 'sonner'

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    })
  }

  return (
    <div className="flex flex-col">
      <section className="py-8 md:py-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-3 md:px-4">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
              Contact Us
            </h1>
            <p className="text-sm md:text-base text-primary-foreground/90">
              Get in touch with our team to discuss how we can help your business grow
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-background">
        <div className="container px-3 md:px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-4 md:p-6">
                  <h2 className="text-xl md:text-2xl font-semibold mb-4">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="name" className="text-xs">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="h-9"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-xs">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="h-9"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-xs">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={formData.phone}
                          onChange={handleChange}
                          className="h-9"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="subject" className="text-xs">Subject</Label>
                        <Input
                          id="subject"
                          placeholder="Project inquiry"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="h-9"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="text-xs">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your project or inquiry..."
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="text-sm"
                      />
                    </div>

                    <Button type="submit" size="default" className="w-full md:w-auto">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-base">Contact Information</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-accent" weight="bold" />
                        </div>
                        <div>
                          <p className="font-medium text-xs mb-0.5">Address</p>
                          <p className="text-xs text-muted-foreground">
                            123 Business Street<br />
                            Corporate City, CC 12345
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Phone className="w-4 h-4 text-accent" weight="bold" />
                        </div>
                        <div>
                          <p className="font-medium text-xs mb-0.5">Phone</p>
                          <p className="text-xs text-muted-foreground">+1 (555) 123-4567</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Envelope className="w-4 h-4 text-accent" weight="bold" />
                        </div>
                        <div>
                          <p className="font-medium text-xs mb-0.5">Email</p>
                          <p className="text-xs text-muted-foreground">info@corptemplate.com</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Clock className="w-4 h-4 text-accent" weight="bold" />
                        </div>
                        <div className="w-full">
                          <p className="font-medium text-xs mb-2">Business Hours</p>
                          <div className="flex flex-col gap-1.5">
                            {[
                              { day: 'Monday', time: '9:00 AM - 6:00 PM' },
                              { day: 'Tuesday', time: '9:00 AM - 6:00 PM' },
                              { day: 'Wednesday', time: '9:00 AM - 6:00 PM' },
                              { day: 'Thursday', time: '9:00 AM - 6:00 PM' },
                              { day: 'Friday', time: '9:00 AM - 6:00 PM' },
                              { day: 'Saturday', time: 'Closed' },
                              { day: 'Sunday', time: 'Closed' },
                            ].map(({ day, time }) => (
                              <div
                                key={day}
                                className="flex items-center justify-between bg-muted/40 rounded-md px-2.5 py-1.5"
                              >
                                <span className="text-xs font-medium text-foreground">{day}</span>
                                <span className="text-xs text-muted-foreground">{time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
