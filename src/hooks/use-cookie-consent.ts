import { useKV } from '@github/spark/hooks'

export type CookiePreferences = {
  necessary: boolean
  functional: boolean
  analytics: boolean
  marketing: boolean
}

export type CookieConsent = {
  hasResponded: boolean
  preferences: CookiePreferences
  timestamp: number
}

const defaultPreferences: CookiePreferences = {
  necessary: true,
  functional: false,
  analytics: false,
  marketing: false,
}

const defaultConsent: CookieConsent = {
  hasResponded: false,
  preferences: defaultPreferences,
  timestamp: 0,
}

export function useCookieConsent() {
  const [consent, setConsent, deleteConsent] = useKV<CookieConsent>(
    'cookie-consent',
    defaultConsent
  )

  const acceptAll = () => {
    setConsent(() => ({
      hasResponded: true,
      preferences: {
        necessary: true,
        functional: true,
        analytics: true,
        marketing: true,
      },
      timestamp: Date.now(),
    }))
  }

  const rejectAll = () => {
    setConsent(() => ({
      hasResponded: true,
      preferences: {
        necessary: true,
        functional: false,
        analytics: false,
        marketing: false,
      },
      timestamp: Date.now(),
    }))
  }

  const savePreferences = (preferences: CookiePreferences) => {
    setConsent(() => ({
      hasResponded: true,
      preferences: {
        ...preferences,
        necessary: true,
      },
      timestamp: Date.now(),
    }))
  }

  const resetConsent = () => {
    deleteConsent()
  }

  return {
    consent,
    acceptAll,
    rejectAll,
    savePreferences,
    resetConsent,
  }
}
