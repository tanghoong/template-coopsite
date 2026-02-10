# Universal Corporate Website Template

A production-ready, reusable corporate website template built with React, TypeScript, Vite, Tailwind CSS, and Shadcn/UI, designed to serve as a foundation for professional business websites.

**Experience Qualities**:
1. **Professional** - Clean, trustworthy design that instills confidence in corporate clients and stakeholders
2. **Accessible** - Mobile-first responsive design ensuring seamless experience across all devices
3. **Modular** - Component-based architecture allowing easy customization and reusability

**Complexity Level**: Light Application (multiple features with basic state)
This template provides multiple pages with routing, a responsive navigation system, dynamic content sections, and component showcase. It's more than a content showcase but doesn't require complex state management or backend integration.

## Essential Features

### Header with Navigation
- **Functionality**: Fixed/sticky header with logo and navigation menu
- **Purpose**: Provides consistent brand presence and site navigation across all pages
- **Trigger**: Loads on every page automatically
- **Progression**: User sees logo (top left) and navigation menu (top right) → On mobile, hamburger menu icon appears → Click opens sliding side panel from left
- **Success criteria**: Logo is visible, navigation works on desktop, mobile menu slides smoothly from left

### News Ticker
- **Functionality**: Auto-scrolling news/announcements banner with pause on hover and touch dragging
- **Purpose**: Highlights important updates, announcements, or promotional messages with interactive controls
- **Trigger**: Displays automatically on page load
- **Progression**: Text scrolls horizontally from right to left → Loops continuously → User hovers to pause animation → User can touch-drag on mobile → Each item is clickable and navigates to related page → Animation resumes smoothly after interaction
- **Success criteria**: Smooth animation, readable text, pause on hover works, touch dragging responsive on mobile, clickable links functional

### Hero Slider
- **Functionality**: Full-width image/content carousel with title, slogan, and CTA button
- **Purpose**: Captures attention and communicates primary value propositions
- **Trigger**: Displays on homepage load
- **Progression**: Slide appears with content → Auto-advances after 5 seconds → User can manually navigate with arrows/dots → CTA button links to relevant page
- **Success criteria**: Smooth transitions, responsive images, functional navigation controls

### Features/Services Grid
- **Functionality**: Grid layout showcasing key services or features with icons, titles, and descriptions
- **Purpose**: Quickly communicates core offerings and value propositions
- **Trigger**: Visible in homepage content area
- **Progression**: User scrolls to section → Sees grid of feature cards → Can click to learn more on dedicated pages
- **Success criteria**: Responsive grid (1 col mobile, 3 cols desktop), clear visual hierarchy

### Multi-Page Routing
- **Functionality**: Client-side routing for Home, About Us, Products, Projects, Services, and Contact pages with automatic scroll-to-top on navigation
- **Purpose**: Organizes content into logical sections typical of corporate sites with smooth navigation experience
- **Trigger**: User clicks navigation menu items
- **Progression**: User clicks nav item → Route changes → Page automatically scrolls to top → New page content loads → URL updates → Active nav state highlights current page
- **Success criteria**: No page refresh, active nav state updates, all pages accessible, automatic scroll to top on navigation, all internal links functional

### Footer
- **Functionality**: Site footer with navigation links, contact information, and copyright
- **Purpose**: Provides secondary navigation and legal/contact information with accessible link colors
- **Trigger**: Visible at bottom of every page
- **Progression**: User scrolls to bottom → Sees organized footer content → Can access quick links → Hover states provide clear visual feedback with proper contrast
- **Success criteria**: Consistent across pages, all links functional with proper hover colors (changes from muted to foreground for visibility), copyright year dynamic, all navigation links use react-router for SPA experience

### Component Showcase Page
- **Functionality**: Dedicated page displaying all available Shadcn/UI components with examples, including cookie consent demo
- **Purpose**: Serves as a reference guide for developers extending the template
- **Trigger**: Accessed via special route or footer link
- **Progression**: User navigates to showcase → Sees categorized components → Can view implementation examples → Can test cookie consent management
- **Success criteria**: All major components visible, organized by category, copy-ready code examples, cookie consent demo functional

### Cookie Consent Management
- **Functionality**: GDPR-compliant cookie consent banner with granular preference controls
- **Purpose**: Ensures legal compliance and provides users control over their privacy preferences
- **Trigger**: Displays on first visit if no consent has been recorded
- **Progression**: Banner appears at bottom of page → User can Accept All, Reject All, or Customize → Customize opens preference dialog with four categories (Necessary, Functional, Analytics, Marketing) → User toggles preferences → Saves and dismisses banner → Preferences persist across sessions → User can update via "Cookie Settings" link in footer
- **Success criteria**: Banner appears on first visit only, preferences persist, manage preferences dialog functional, reset capability works, integration with Privacy Policy page

## Edge Case Handling

- **No JavaScript**: Semantic HTML ensures basic content accessibility even without JS
- **Slow Network**: Progressive loading with loading states for images and content
- **Small Screens**: Mobile-first design with breakpoints at 768px and 1024px
- **Large Screens**: Max-width container prevents excessive stretching on ultra-wide displays
- **Empty Content**: Placeholder content and structure ready for customization
- **Long Navigation**: Mobile menu scrollable if navigation items exceed viewport height
- **News Ticker Interaction**: Pauses smoothly on hover, resumes after mouse leave; supports touch dragging on mobile with momentum
- **Footer Link Visibility**: Hover states use foreground color instead of accent to ensure visibility on light backgrounds
- **Navigation Scroll**: Automatically scrolls to page top when navigating between routes to prevent users landing mid-page
- **Internal Links**: All CTA buttons and links use react-router-dom Link components for seamless SPA navigation without page reloads
- **Cookie Consent Persistence**: Preferences stored in localStorage and persist across sessions; banner only appears if no consent recorded
- **Cookie Preference Updates**: Users can modify preferences anytime via footer link; component demonstrates current status in showcase page

## Design Direction

The design should evoke trust, professionalism, and modern sophistication. It must feel corporate without being sterile—approachable yet authoritative. Clean lines, generous white space, and purposeful use of color create a refined aesthetic suitable for B2B and enterprise contexts.

## Color Selection

A sophisticated corporate palette balancing trust, professionalism, and modern energy.

- **Primary Color**: Deep Navy Blue `oklch(0.30 0.05 250)` - Communicates trust, stability, and corporate professionalism
- **Secondary Colors**: 
  - Slate Gray `oklch(0.45 0.01 250)` - Supporting color for text and secondary UI elements
  - Light Background `oklch(0.98 0.005 250)` - Soft background providing breathing room
- **Accent Color**: Vibrant Teal `oklch(0.65 0.15 195)` - Attention-grabbing color for CTAs and interactive elements
- **Foreground/Background Pairings**:
  - Primary (Navy): White text `oklch(1 0 0)` - Ratio 11.2:1 ✓
  - Accent (Teal): White text `oklch(1 0 0)` - Ratio 4.9:1 ✓
  - Background (Light): Dark text `oklch(0.20 0.02 250)` - Ratio 14.5:1 ✓
  - Secondary (Slate): White text `oklch(1 0 0)` - Ratio 6.8:1 ✓

## Font Selection

Typography should communicate clarity and professionalism while maintaining excellent readability across devices. Use **Inter** for headings (clean, modern sans-serif with excellent legibility) and **Inter** for body text as well, maintaining consistency while using weight and size variations for hierarchy.

- **Typographic Hierarchy**:
  - H1 (Page Titles): Inter SemiBold/48px/tight letter-spacing (-0.02em)
  - H2 (Section Headings): Inter SemiBold/36px/tight letter-spacing (-0.01em)
  - H3 (Subsections): Inter Medium/24px/normal letter-spacing
  - H4 (Card Titles): Inter Medium/20px/normal letter-spacing
  - Body Text: Inter Regular/16px/relaxed line-height (1.6)
  - Small Text: Inter Regular/14px/normal line-height (1.5)
  - Button Text: Inter Medium/16px/normal letter-spacing

## Animations

Animations should enhance usability and provide subtle feedback without distracting from content. Use motion purposefully to guide attention and confirm interactions.

- **Navigation**: Mobile menu slides in from left with 300ms ease-out transition; automatic scroll to top on page navigation
- **Hero Slider**: Smooth fade transitions between slides with 500ms duration
- **News Ticker**: Continuous horizontal scroll at consistent speed (30s loop); pauses smoothly on hover; resumes with ease-out transition; supports touch dragging on mobile with smooth momentum
- **Hover States**: Subtle scale (1.02) and shadow changes on cards with 200ms transition
- **Page Transitions**: Fade-in content on route changes with 200ms delay; scroll position resets to top
- **CTA Buttons**: Background color shift and slight lift on hover (150ms ease); gap animation on icon spacing
- **Scroll Reveal**: Optional fade-in-up animation for sections as they enter viewport
- **Footer Links**: Color transition from muted-foreground to foreground on hover (150ms duration)

## Component Selection

- **Components**:
  - `Button`: Primary CTAs, navigation menu items, hero buttons (variants: default, outline, ghost)
  - `Card`: Feature cards, project showcases, service listings
  - `Sheet`: Mobile navigation sliding panel from left side
  - `Carousel`: Hero slider implementation with auto-play and manual controls
  - `Separator`: Visual breaks between sections and footer content
  - `Badge`: News ticker items, feature tags, status indicators
  - `Avatar`: Team member photos on About page (if needed)
  - `Accordion`: FAQ sections, expandable content on Services page
  - `Form` + `Input` + `Textarea`: Contact page form implementation
  
- **Customizations**:
  - Custom news ticker component using marquee or transform animation
  - Custom page layout wrapper component for consistent structure
  - Custom navigation component handling both desktop and mobile states
  - Logo component accepting SVG or image source
  
- **States**:
  - Buttons: Default, hover (lift + color shift), active (pressed), disabled (reduced opacity)
  - Navigation links: Default, hover (underline), active (bold + accent color)
  - Form inputs: Default, focus (accent border + ring), error (destructive border), filled
  - Cards: Default, hover (shadow elevation + slight scale)
  
- **Icon Selection**:
  - `List` (hamburger menu): Mobile navigation trigger
  - `X` (close): Mobile menu close button
  - `ArrowRight`: CTA button indicators, carousel navigation
  - `ArrowLeft`: Carousel navigation back
  - `Building`: About/Company icon
  - `Package`: Products icon
  - `Wrench`: Services icon
  - `Briefcase`: Projects icon
  - `Envelope`: Contact icon
  - `CheckCircle`: Feature/benefit checkmarks
  
- **Spacing**:
  - Container padding: px-4 (mobile), px-6 (tablet), px-8 (desktop)
  - Section spacing: py-12 (mobile), py-16 (tablet), py-24 (desktop)
  - Card padding: p-6
  - Grid gaps: gap-4 (mobile), gap-6 (tablet), gap-8 (desktop)
  - Header height: h-16 (mobile), h-20 (desktop)
  
- **Mobile**:
  - Header: Logo shrinks slightly, menu becomes hamburger icon
  - Navigation: Transforms into full-height side sheet sliding from left
  - Hero: Single column, reduced text sizes, CTA button full-width
  - Features grid: 1 column on mobile, 2 columns on tablet, 3 columns on desktop
  - Footer: Stack navigation columns vertically
  - News ticker: Reduce font size, maintain scroll speed
  - Images: Full-width responsive with aspect-ratio preservation
