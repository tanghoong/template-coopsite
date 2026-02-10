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
      <div className="container flex h-14 items-center justify-between px-3 md:px-4">
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Building className="w-5 h-5 text-primary-foreground" weight="bold" />
          </div>
          <span className="font-semibold text-base md:text-lg tracking-tight">CorpTemplate</span>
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
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <List className="h-5 w-5" weight="bold" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[260px] p-0">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                    <Building className="w-5 h-5 text-primary-foreground" weight="bold" />
                  </div>
                  <span className="font-semibold text-base">CorpTemplate</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-7 w-7"
                >
                  <X className="h-4 w-4" weight="bold" />
                </Button>
              </div>
              <nav className="flex flex-col p-3 gap-1 flex-1 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
                      <Button
                        variant={isActive(item.path) ? 'default' : 'ghost'}
                        className={cn(
                          'w-full justify-start gap-2 h-10 text-sm',
                          isActive(item.path) && 'font-semibold'
                        )}
                      >
                        <Icon className="h-4 w-4" weight={isActive(item.path) ? 'fill' : 'regular'} />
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
