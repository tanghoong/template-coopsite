import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { List, X, Building, Package, Wrench, Briefcase, Envelope, House } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Home', path: '/', icon: House },
  { name: 'About Us', path: '/about', icon: Building },
  { name: 'Products', path: '/products', icon: Package },
  { name: 'Services', path: '/services', icon: Wrench },
  { name: 'Projects', path: '/projects', icon: Briefcase },
  { name: 'Contact', path: '/contact', icon: Envelope },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card backdrop-blur supports-[backdrop-filter]:bg-card/95">
      <div className="container flex h-16 md:h-20 items-center justify-between px-4 md:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg">
            <Building className="w-6 h-6 md:w-7 md:h-7 text-primary-foreground" weight="bold" />
          </div>
          <span className="font-semibold text-lg md:text-xl tracking-tight">CorpTemplate</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive(item.path) ? 'default' : 'ghost'}
                className={cn(
                  'transition-all duration-150',
                  isActive(item.path) && 'font-semibold'
                )}
              >
                {item.name}
              </Button>
            </Link>
          ))}
        </nav>

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <List className="h-6 w-6" weight="bold" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] sm:w-[350px] p-0">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                    <Building className="w-6 h-6 text-primary-foreground" weight="bold" />
                  </div>
                  <span className="font-semibold text-lg">CorpTemplate</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-8 w-8"
                >
                  <X className="h-5 w-5" weight="bold" />
                </Button>
              </div>
              <nav className="flex flex-col p-4 gap-2 flex-1 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
                      <Button
                        variant={isActive(item.path) ? 'default' : 'ghost'}
                        className={cn(
                          'w-full justify-start gap-3 h-12 text-base',
                          isActive(item.path) && 'font-semibold'
                        )}
                      >
                        <Icon className="h-5 w-5" weight={isActive(item.path) ? 'fill' : 'regular'} />
                        {item.name}
                      </Button>
                    </Link>
                  )
                })}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
