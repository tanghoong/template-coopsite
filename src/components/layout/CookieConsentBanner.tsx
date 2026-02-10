import { useState } from 'react'
import { Cookie, ChartLine, ShoppingCart, Gear } from '@phosphor-icons/react'
import { useCookieConsent } from '@/hooks/use-cookie-consent'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const cookieCategories = [
  {
    id: 'necessary' as const,
    title: 'Necessary Cookies',
    description: 'Essential for the website to function properly. These cookies enable core functionality such as security, network management, and accessibility.',
    icon: Cookie,
    required: true,
  },
  {
    id: 'functional' as const,
    title: 'Functional Cookies',
    description: 'Enable enhanced functionality and personalization, such as remembering your preferences and settings.',
    icon: Gear,
    required: false,
  },
  {
    id: 'analytics' as const,
    title: 'Analytics Cookies',
    description: 'Help us understand how visitors interact with our website by collecting and reporting information anonymously.',
    icon: ChartLine,
    required: false,
  },
  {
    id: 'marketing' as const,
    title: 'Marketing Cookies',
    description: 'Used to track visitors across websites to display relevant and engaging advertisements.',
    icon: ShoppingCart,
    required: false,
  },
]

export function CookieConsentBanner() {
  const { consent, acceptAll, rejectAll, savePreferences } = useCookieConsent()
  const [showPreferences, setShowPreferences] = useState(false)
  const [preferences, setPreferences] = useState(consent?.preferences ?? {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  })

  if (consent?.hasResponded) {
    return null
  }

  const handleSavePreferences = () => {
    savePreferences(preferences)
    setShowPreferences(false)
  }

  const togglePreference = (key: keyof typeof preferences) => {
    if (key === 'necessary') return
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-in slide-in-from-bottom-5 duration-500">
        <Card className="max-w-6xl mx-auto shadow-2xl border-2">
          <div className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-3">
                  <Cookie className="w-6 h-6 text-primary flex-shrink-0 mt-1" weight="duotone" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">We Value Your Privacy</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
                      By clicking "Accept All", you consent to our use of cookies. You can customize your preferences or reject 
                      non-essential cookies.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Read our</span>
                  <a href="/privacy-policy" className="underline hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                  <span>and</span>
                  <a href="/terms-of-service" className="underline hover:text-foreground transition-colors">
                    Cookie Policy
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 md:min-w-[200px]">
                <Button
                  onClick={acceptAll}
                  className="w-full"
                  size="lg"
                >
                  Accept All
                </Button>
                <Button
                  onClick={rejectAll}
                  variant="outline"
                  className="w-full"
                  size="lg"
                >
                  Reject All
                </Button>
                <Button
                  onClick={() => setShowPreferences(true)}
                  variant="ghost"
                  className="w-full"
                  size="lg"
                >
                  Customize
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Cookie className="w-6 h-6" weight="duotone" />
              Cookie Preferences
            </DialogTitle>
            <DialogDescription>
              Manage your cookie preferences. You can enable or disable different types of cookies below. 
              Note that blocking some types of cookies may impact your experience on our website.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {cookieCategories.map((category, index) => {
              const Icon = category.icon
              const isEnabled = preferences[category.id]
              
              return (
                <div key={category.id}>
                  {index > 0 && <Separator className="mb-6" />}
                  
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" weight="duotone" />
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-semibold text-base">{category.title}</h4>
                          {category.required && (
                            <span className="inline-block text-xs text-muted-foreground mt-1">
                              Always Active
                            </span>
                          )}
                        </div>
                        
                        <Switch
                          checked={isEnabled}
                          disabled={category.required}
                          onCheckedChange={() => togglePreference(category.id)}
                          aria-label={`Toggle ${category.title}`}
                        />
                      </div>
                      
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4">
            <Button
              onClick={() => setShowPreferences(false)}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSavePreferences}
              className="flex-1"
            >
              Save Preferences
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
