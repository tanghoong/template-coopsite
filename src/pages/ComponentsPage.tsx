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
import { CheckCircle, Info, Warning } from '@phosphor-icons/react'

export function ComponentsPage() {
  const [sliderValue, setSliderValue] = useState([50])
  const [switchValue, setSwitchValue] = useState(false)
  const [progress, setProgress] = useState(66)

  return (
    <div className="flex flex-col">
      <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
              Component Showcase
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              Explore all available UI components from Shadcn/UI used in this template
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-24 bg-background">
        <div className="container px-4 md:px-6 lg:px-8 space-y-12">
          
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Buttons</h2>
              <p className="text-muted-foreground">Various button styles and sizes</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-4">
                  <Button>Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button size="sm">Small</Button>
                  <Button size="lg">Large</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Form Elements</h2>
              <p className="text-muted-foreground">Input fields, textareas, and form controls</p>
            </div>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="input-demo">Input Field</Label>
                  <Input id="input-demo" placeholder="Enter text here..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="textarea-demo">Textarea</Label>
                  <Textarea id="textarea-demo" placeholder="Enter longer text here..." rows={4} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="select-demo">Select</Label>
                  <Select>
                    <SelectTrigger id="select-demo">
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

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Badges</h2>
              <p className="text-muted-foreground">Labels and status indicators</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Interactive Controls</h2>
              <p className="text-muted-foreground">Switches, checkboxes, and radio buttons</p>
            </div>
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <Label htmlFor="switch-demo">Toggle Switch</Label>
                  <Switch id="switch-demo" checked={switchValue} onCheckedChange={setSwitchValue} />
                </div>
                <Separator />
                <div className="space-y-3">
                  <Label>Checkboxes</Label>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="check1" />
                      <Label htmlFor="check1">Option 1</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="check2" />
                      <Label htmlFor="check2">Option 2</Label>
                    </div>
                  </div>
                </div>
                <Separator />
                <RadioGroup defaultValue="radio1">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="radio1" id="radio1" />
                    <Label htmlFor="radio1">Radio Option 1</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="radio2" id="radio2" />
                    <Label htmlFor="radio2">Radio Option 2</Label>
                  </div>
                </RadioGroup>
                <Separator />
                <div className="space-y-2">
                  <Label>Slider (Value: {sliderValue[0]})</Label>
                  <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Alerts</h2>
              <p className="text-muted-foreground">Information and status messages</p>
            </div>
            <div className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" weight="bold" />
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>
                  This is an informational alert message
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <Warning className="h-4 w-4" weight="bold" />
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  This is a warning or error alert message
                </AlertDescription>
              </Alert>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Progress</h2>
              <p className="text-muted-foreground">Progress indicators</p>
            </div>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Tabs</h2>
              <p className="text-muted-foreground">Tabbed content navigation</p>
            </div>
            <Tabs defaultValue="tab1" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                <TabsTrigger value="tab3">Tab 3</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">
                <Card>
                  <CardHeader>
                    <CardTitle>Tab 1 Content</CardTitle>
                    <CardDescription>This is the content for tab 1</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Tab content goes here</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="tab2">
                <Card>
                  <CardHeader>
                    <CardTitle>Tab 2 Content</CardTitle>
                    <CardDescription>This is the content for tab 2</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Tab content goes here</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="tab3">
                <Card>
                  <CardHeader>
                    <CardTitle>Tab 3 Content</CardTitle>
                    <CardDescription>This is the content for tab 3</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Tab content goes here</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Accordion</h2>
              <p className="text-muted-foreground">Collapsible content sections</p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Section 1</AccordionTrigger>
                <AccordionContent>
                  This is the content for section 1. It can be expanded and collapsed.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Section 2</AccordionTrigger>
                <AccordionContent>
                  This is the content for section 2. It can be expanded and collapsed.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Section 3</AccordionTrigger>
                <AccordionContent>
                  This is the content for section 3. It can be expanded and collapsed.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Dialogs</h2>
              <p className="text-muted-foreground">Modal dialogs and alerts</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>Open Dialog</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Dialog Title</DialogTitle>
                        <DialogDescription>
                          This is a dialog description explaining what this dialog is for.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-4">
                        <p className="text-sm text-muted-foreground">Dialog content goes here.</p>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline">Open Alert Dialog</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete your data.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  <Button onClick={() => toast.success('Success notification', { description: 'This is a success toast' })}>
                    Show Toast
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Avatar & Skeleton</h2>
              <p className="text-muted-foreground">User avatars and loading states</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-6 items-center">
                  <Avatar>
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>AB</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold mb-2">Cards</h2>
              <p className="text-muted-foreground">Content containers</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                  <CardDescription>Card description goes here</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Card content goes here</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Hover Card</CardTitle>
                  <CardDescription>This card has hover effects</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Hover over this card to see the effect</p>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}
