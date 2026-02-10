import { Link } from 'react-router-dom'
import { Building, Envelope, MapPin, Phone } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'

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
}

export function Footer() {
  const currentYear = new Date().getFullYear()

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
          <div className="flex gap-4">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
