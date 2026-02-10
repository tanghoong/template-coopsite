import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { House, ArrowClockwise, EnvelopeSimple } from '@phosphor-icons/react'

export function ServerErrorPage() {
  const handleRefresh = () => {
    window.location.reload()
  }

  return (
    <div className="min-h-[calc(100vh-400px)] bg-background flex items-center justify-center px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-destructive mb-4">500</h1>
          <h2 className="text-3xl font-semibold text-foreground mb-4">Internal Server Error</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            Something went wrong on our end. We apologize for the inconvenience and are working to fix the issue.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button onClick={handleRefresh} size="lg" className="gap-2">
            <ArrowClockwise weight="bold" />
            Refresh Page
          </Button>
          
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link to="/">
              <House weight="fill" />
              Go to Homepage
            </Link>
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            What you can do:
          </p>
          <div className="space-y-2 text-sm text-muted-foreground max-w-md mx-auto">
            <p className="flex items-start gap-2">
              <span className="font-medium text-foreground min-w-[20px]">•</span>
              <span className="text-left">Try refreshing the page after a few moments</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="font-medium text-foreground min-w-[20px]">•</span>
              <span className="text-left">Clear your browser cache and cookies</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="font-medium text-foreground min-w-[20px]">•</span>
              <span className="text-left">Return to the homepage and try again</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="font-medium text-foreground min-w-[20px]">•</span>
              <span className="text-left">Contact our support team if the problem persists</span>
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <EnvelopeSimple size={20} />
            <span className="text-sm">
              Report this issue: <Link to="/contact" className="text-primary hover:underline">support@yourcompany.com</Link>
            </span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground font-mono">
            Error Code: 500 | Timestamp: {new Date().toISOString()}
          </p>
        </div>
      </div>
    </div>
  )
}
