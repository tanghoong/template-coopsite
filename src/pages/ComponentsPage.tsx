import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { CheckCircle, Info, Warning, Cookie } from '@phosphor-icons/react'
import { useCookieConsent } from '@/hooks/use-cookie-consent'
import { CookiePreferencesDialog } from '@/components/layout/CookiePreferencesDialog'

export function ComponentsPage() {
  const [sliderValue, setSliderValue] = useState([50])
  const [switchValue, setSwitchValue] = useState(false)
  const [progress, setProgress] = useState(66)
  const [showCookiePreferences, setShowCookiePreferences] = useState(false)
  const { consent, resetConsent } = useCookieConsent()

  return (
    <div className="flex flex-col">
      <section className="py-8 md:py-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-3 md:px-4">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
              Component Showcase
            </h1>
            <p className="text-sm md:text-base text-primary-foreground/90">
              Explore all available UI components from Shadcn/UI used in this template
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-background">
        <div className="container px-3 md:px-4 space-y-8">
          
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Buttons</h2>
              <p className="text-sm text-muted-foreground">Various button styles and sizes</p>
            </div>
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  <Button size="sm">Default</Button>
                  <Button size="sm" variant="secondary">Secondary</Button>
                  <Button size="sm" variant="outline">Outline</Button>
                  <Button size="sm" variant="ghost">Ghost</Button>
                  <Button size="sm" variant="destructive">Destructive</Button>
                  <Button size="sm" disabled>Disabled</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Form Elements</h2>
              <p className="text-sm text-muted-foreground">Input fields, textareas, and form controls</p>
            </div>
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="input-demo" className="text-xs">Input Field</Label>
                  <Input id="input-demo" placeholder="Enter text here..." className="h-9" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="textarea-demo" className="text-xs">Textarea</Label>
                  <Textarea id="textarea-demo" placeholder="Enter longer text here..." rows={3} className="text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="select-demo" className="text-xs">Select</Label>
                  <Select>
                    <SelectTrigger id="select-demo" className="h-9">
                      <SelectValue placeholder="Choose an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="option1">Option 1</SelectItem>
                      <SelectItem value="option2">Option 2</SelectItem>
                      <SelectItem value="option3">Option 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Badges</h2>
              <p className="text-sm text-muted-foreground">Labels and status indicators</p>
            </div>
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  <Badge className="text-xs">Default</Badge>
                  <Badge className="text-xs" variant="secondary">Secondary</Badge>
                  <Badge className="text-xs" variant="outline">Outline</Badge>
                  <Badge className="text-xs" variant="destructive">Destructive</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Interactive Controls</h2>
              <p className="text-sm text-muted-foreground">Switches, checkboxes, and radio buttons</p>
            </div>
            <Card>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="switch-demo" className="text-sm">Toggle Switch</Label>
                  <Switch id="switch-demo" checked={switchValue} onCheckedChange={setSwitchValue} />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label className="text-sm">Checkboxes</Label>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="check1" />
                      <Label htmlFor="check1" className="text-sm">Option 1</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="check2" />
                      <Label htmlFor="check2" className="text-sm">Option 2</Label>
                    </div>
                  </div>
                </div>
                <Separator />
                <RadioGroup defaultValue="radio1">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="radio1" id="radio1" />
                    <Label htmlFor="radio1" className="text-sm">Radio Option 1</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="radio2" id="radio2" />
                    <Label htmlFor="radio2" className="text-sm">Radio Option 2</Label>
                  </div>
                </RadioGroup>
                <Separator />
                <div className="space-y-1.5">
                  <Label className="text-sm">Slider (Value: {sliderValue[0]})</Label>
                  <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Alerts</h2>
              <p className="text-sm text-muted-foreground">Information and status messages</p>
            </div>
            <div className="space-y-3">
              <Alert>
                <Info className="h-4 w-4" weight="bold" />
                <AlertTitle className="text-sm">Information</AlertTitle>
                <AlertDescription className="text-xs">
                  This is an informational alert message
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <Warning className="h-4 w-4" weight="bold" />
                <AlertTitle className="text-sm">Warning</AlertTitle>
                <AlertDescription className="text-xs">
                  This is a warning or error alert message
                </AlertDescription>
              </Alert>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Progress</h2>
              <p className="text-sm text-muted-foreground">Progress indicators</p>
            </div>
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Tabs</h2>
              <p className="text-sm text-muted-foreground">Tabbed content navigation</p>
            </div>
            <Tabs defaultValue="tab1" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="tab1" className="text-sm">Tab 1</TabsTrigger>
                <TabsTrigger value="tab2" className="text-sm">Tab 2</TabsTrigger>
                <TabsTrigger value="tab3" className="text-sm">Tab 3</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Tab 1 Content</CardTitle>
                    <CardDescription className="text-xs">This is the content for tab 1</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Tab content goes here</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="tab2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Tab 2 Content</CardTitle>
                    <CardDescription className="text-xs">This is the content for tab 2</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Tab content goes here</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="tab3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Tab 3 Content</CardTitle>
                    <CardDescription className="text-xs">This is the content for tab 3</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Tab content goes here</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Accordion</h2>
              <p className="text-sm text-muted-foreground">Collapsible content sections</p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm">Section 1</AccordionTrigger>
                <AccordionContent className="text-xs">
                  This is the content for section 1. It can be expanded and collapsed.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-sm">Section 2</AccordionTrigger>
                <AccordionContent className="text-xs">
                  This is the content for section 2. It can be expanded and collapsed.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-sm">Section 3</AccordionTrigger>
                <AccordionContent className="text-xs">
                  This is the content for section 3. It can be expanded and collapsed.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Dialogs</h2>
              <p className="text-sm text-muted-foreground">Modal dialogs and alerts</p>
            </div>
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm">Open Dialog</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="text-lg">Dialog Title</DialogTitle>
                        <DialogDescription className="text-sm">
                          This is a dialog description explaining what this dialog is for.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-3">
                        <p className="text-sm text-muted-foreground">Dialog content goes here.</p>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="sm" variant="outline">Open Alert Dialog</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-lg">Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription className="text-sm">
                          This action cannot be undone. This will permanently delete your data.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="text-sm">Cancel</AlertDialogCancel>
                        <AlertDialogAction className="text-sm">Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  <Button size="sm" onClick={() => toast.success('Success notification', { description: 'This is a success toast' })}>
                    Show Toast
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Avatar & Skeleton</h2>
              <p className="text-sm text-muted-foreground">User avatars and loading states</p>
            </div>
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-4 items-center">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="text-xs">JD</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="text-xs">AB</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1.5">
                    <Skeleton className="h-3 w-[200px]" />
                    <Skeleton className="h-3 w-[160px]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Cards</h2>
              <p className="text-sm text-muted-foreground">Content containers</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Card Title</CardTitle>
                  <CardDescription className="text-xs">Card description goes here</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Card content goes here</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Hover Card</CardTitle>
                  <CardDescription className="text-xs">This card has hover effects</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Hover over this card to see the effect</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold mb-1">Cookie Consent</h2>
              <p className="text-sm text-muted-foreground">Cookie consent banner and preferences management</p>
            </div>
            <Card>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <Cookie className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" weight="duotone" />
                  <div className="flex-1 space-y-2">
                    <div>
                      <h4 className="text-sm font-semibold">Current Status</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {consent?.hasResponded 
                          ? 'Cookie preferences have been set' 
                          : 'Cookie consent banner is currently active'}
                      </p>
                    </div>
                    {consent?.hasResponded && (
                      <div className="space-y-1">
                        <p className="text-xs font-medium">Active Preferences:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {consent.preferences.necessary && (
                            <Badge variant="default" className="text-xs">Necessary</Badge>
                          )}
                          {consent.preferences.functional && (
                            <Badge variant="secondary" className="text-xs">Functional</Badge>
                          )}
                          {consent.preferences.analytics && (
                            <Badge variant="secondary" className="text-xs">Analytics</Badge>
                          )}
                          {consent.preferences.marketing && (
                            <Badge variant="secondary" className="text-xs">Marketing</Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex flex-wrap gap-2">
                  <Button 
                    size="sm" 
                    onClick={() => setShowCookiePreferences(true)}
                  >
                    Manage Preferences
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      resetConsent()
                      toast.success('Cookie preferences reset', {
                        description: 'The cookie consent banner will appear again'
                      })
                    }}
                  >
                    Reset Consent
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </section>

      <CookiePreferencesDialog
        open={showCookiePreferences}
        onOpenChange={setShowCookiePreferences}
      />
    </div>
  )
}
