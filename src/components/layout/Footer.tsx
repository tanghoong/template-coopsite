import { Link } from 'react-router-dom'
import { Building, Envelope, MapPin, Phone, ArrowRight, Cookie } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { CookiePreferencesDialog } from '@/components/layout/CookiePreferencesDialog'

const footerLinks = {
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ],
  services: [
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Components', path: '/components' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms-of-service' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()
  const [showCookiePreferences, setShowCookiePreferences] = useState(false)

  return (
    <footer className="bg-card border-t mt-auto">
      <div className="container px-3 md:px-4 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Building className="w-5 h-5 text-primary-foreground" weight="bold" />
              </div>
              <span className="font-semibold text-base">CorpTemplate</span>
            </div>
            <p className="text-xs text-muted-foreground">
              A modern, professional corporate website template built for businesses that value quality and performance.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Solutions</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" weight="bold" />
                <span>123 Business Street, Corporate City, CC 12345</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="w-3.5 h-3.5 flex-shrink-0" weight="bold" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground">
                <Envelope className="w-3.5 h-3.5 flex-shrink-0" weight="bold" />
                <span>info@corptemplate.com</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            &copy; {currentYear} CorpTemplate. All rights reserved.
          </p>
          <div className="flex gap-4 items-center">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setShowCookiePreferences(true)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150 flex items-center gap-1"
              aria-label="Manage cookie preferences"
            >
              <Cookie className="w-3.5 h-3.5" weight="bold" />
              Cookie Settings
            </button>
          </div>
        </div>
      </div>

      <div className="border-t bg-foreground">
        <div className="container px-3 md:px-4 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <h3 className="text-lg md:text-xl font-semibold text-background mb-1">
                Need a Website for Your Business?
              </h3>
              <p className="text-xs md:text-sm text-background/80">
                Get started today with our professional website solutions
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 transition-all duration-200 group"
            >
              <a href="/contact" className="flex items-center gap-2">
                Register Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" weight="bold" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <CookiePreferencesDialog
        open={showCookiePreferences}
        onOpenChange={setShowCookiePreferences}
      />
    </footer>
  )
}
