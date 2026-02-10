import { useState, useEffect } from 'react'
import { Cookie, ChartLine, ShoppingCart, Gear } from '@phosphor-icons/react'
import { useCookieConsent, CookiePreferences } from '@/hooks/use-cookie-consent'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { toast } from 'sonner'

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

interface CookiePreferencesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CookiePreferencesDialog({ open, onOpenChange }: CookiePreferencesDialogProps) {
  const { consent, savePreferences } = useCookieConsent()
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  })

  useEffect(() => {
    if (consent?.preferences) {
      setPreferences(consent.preferences)
    }
  }, [consent])

  const handleSavePreferences = () => {
    savePreferences(preferences)
    toast.success('Cookie preferences updated successfully')
    onOpenChange(false)
  }

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'necessary') return
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
            onClick={() => onOpenChange(false)}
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
  )
}
