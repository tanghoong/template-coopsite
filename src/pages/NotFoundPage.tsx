import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { House, ArrowLeft, MagnifyingGlass } from '@phosphor-icons/react'

export function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-400px)] bg-background flex items-center justify-center px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-3xl font-semibold text-foreground mb-4">Page Not Found</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="gap-2">
            <Link to="/">
              <House weight="fill" />
              Go to Homepage
            </Link>
          </Button>
          
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link to="javascript:history.back()">
              <ArrowLeft weight="bold" />
              Go Back
            </Link>
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            Looking for something specific? Try these popular pages:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild variant="link" size="sm">
              <Link to="/about">About Us</Link>
            </Button>
            <Button asChild variant="link" size="sm">
              <Link to="/products">Products</Link>
            </Button>
            <Button asChild variant="link" size="sm">
              <Link to="/services">Services</Link>
            </Button>
            <Button asChild variant="link" size="sm">
              <Link to="/projects">Projects</Link>
            </Button>
            <Button asChild variant="link" size="sm">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>

        <div className="mt-8">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <MagnifyingGlass size={20} />
            <span className="text-sm">Need help? <Link to="/contact" className="text-primary hover:underline">Contact our support team</Link></span>
          </div>
        </div>
      </div>
    </div>
  )
}
