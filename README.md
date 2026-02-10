# Corporate Website Template

A modern, professional, and fully responsive corporate website template built with React, TypeScript, Vite, Tailwind CSS, and Shadcn/UI. This template is designed to serve as a universal foundation for business websites.

## Features

- **Modern Tech Stack**: Built with React 19, TypeScript, and Vite for optimal performance
- **Professional Design**: Clean, corporate aesthetic with a sophisticated color palette
- **Mobile-First Responsive**: Seamlessly adapts to all screen sizes with special mobile navigation
- **Complete Page Set**: Pre-built pages for Home, About, Products, Services, Projects, Contact, Privacy Policy, Terms of Service, 404, and 500 error pages
- **Component Library**: Full integration with Shadcn/UI components
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Production Ready**: Fully functional with realistic placeholder content ready to replace
- **Smart Navigation**: Automatic scroll-to-top on page changes for better UX
- **Interactive News Ticker**: Pause on hover, touch-drag on mobile, clickable news items
- **Cookie Consent Management**: GDPR-compliant cookie banner with granular preferences
- **All Links Working**: Proper react-router integration for seamless SPA experience
- **Legal Pages Included**: Privacy Policy and Terms of Service templates ready for customization
- **Error Handling**: Professional 404 and 500 error pages with helpful navigation

## Pages Included

1. **Home Page**
   - Hero slider with auto-advance and manual controls
   - Features section highlighting key benefits
   - Statistics showcase
   - Call-to-action sections

2. **About Us**
   - Company story and mission
   - Core values presentation
   - Professional layout

3. **Products**
   - Product showcase cards
   - Feature lists and pricing
   - Category badges

4. **Services**
   - Service offerings grid
   - Detailed feature descriptions
   - Contact integration

5. **Projects**
   - Portfolio showcase
   - Case study previews
   - Results and metrics

6. **Contact**
   - Contact form with validation
   - Business information
   - Office hours and emergency support

7. **Component Showcase**
   - Live examples of all Shadcn/UI components
   - Interactive demonstrations
   - Cookie consent management demo
   - Reference for developers

8. **Privacy Policy**
   - Comprehensive privacy policy template
   - GDPR-ready sections
   - Data collection and usage information
   - Detailed cookie policy information
   - User rights and choices

9. **Terms of Service**
   - Complete terms of service template
   - User agreements and licensing
   - Liability and warranty disclaimers
   - Legal compliance ready

10. **404 Not Found**
    - User-friendly error page
    - Quick navigation links
    - Search assistance
    - Modern, on-brand design

11. **500 Server Error**
    - Professional error handling
    - Troubleshooting suggestions
    - Contact support options
    - Error tracking information

## Design System

### Color Palette
- **Primary**: Deep Navy Blue (oklch(0.30 0.05 250)) - Trust and professionalism
- **Secondary**: Slate Gray (oklch(0.45 0.01 250)) - Supporting elements
- **Accent**: Vibrant Teal (oklch(0.65 0.15 195)) - Call-to-action and highlights
- **Background**: Light (oklch(0.98 0.005 250)) - Clean, modern feel

### Typography
- **Font Family**: Inter - Modern, professional sans-serif
- **Headings**: SemiBold weight with tight letter spacing
- **Body**: Regular weight with relaxed line height (1.6)

### Key Components
- Header with sticky navigation and active state highlighting
- Mobile slide-in menu from left with smooth transitions
- News ticker with auto-scroll, pause on hover, touch-drag support, and clickable items
- Cookie consent banner with granular preferences management (GDPR-compliant)
- Hero slider with fade transitions and manual/auto controls
- Feature cards with hover effects and proper link integration
- Responsive footer with improved hover states and cookie settings link
- Automatic scroll-to-top on navigation between pages

## Installation

This template is ready to use. Simply start the development server:

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx               # Main navigation header
│   │   ├── Footer.tsx               # Site footer with cookie settings
│   │   ├── NewsTicker.tsx           # Auto-scrolling news banner
│   │   ├── CookieConsentBanner.tsx  # Cookie consent banner
│   │   └── CookiePreferencesDialog.tsx # Cookie preferences modal
│   ├── home/
│   │   ├── HeroSlider.tsx           # Homepage hero carousel
│   │   └── FeaturesSection.tsx      # Features grid
│   └── ui/                          # Shadcn/UI components
├── hooks/
│   ├── use-mobile.ts                # Mobile detection hook
│   └── use-cookie-consent.ts        # Cookie consent management
├── pages/
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ProductsPage.tsx
│   ├── ServicesPage.tsx
│   ├── ProjectsPage.tsx
│   ├── ContactPage.tsx
│   ├── ComponentsPage.tsx           # Includes cookie demo
│   ├── PrivacyPolicyPage.tsx        # Privacy policy with cookie info
│   ├── TermsOfServicePage.tsx       # Terms of service
│   ├── NotFoundPage.tsx             # 404 error page
│   └── ServerErrorPage.tsx          # 500 error page
├── App.tsx                          # Main app with routing
├── index.css                        # Custom styles
└── main.css                         # Theme configuration
```

## Customization Guide

This template is designed to be easily customizable. All content can be replaced by searching and updating specific strings and data structures.

### Quick Replacement Guide

**Company Branding:**
1. Search and replace "CorpTemplate" with your company name throughout the project
2. Update the logo in `Header.tsx` and `Footer.tsx` (currently using Building icon)
3. Update the page title in `index.html`

**Contact Information:**
1. Update addresses, phone, and email in `Footer.tsx`
2. Update the same information in `ContactPage.tsx`
3. Modify the contact form submission handler in `ContactPage.tsx`

**Content Updates:**
1. **News Ticker** (`NewsTicker.tsx`): Update the `newsItems` array with your announcements and links
2. **Hero Slider** (`HeroSlider.tsx`): Modify the `slides` array with your messaging and CTAs
3. **Features** (`FeaturesSection.tsx`): Replace feature descriptions and icons
4. **Products** (`ProductsPage.tsx`): Update the `products` array with your offerings
5. **Services** (`ServicesPage.tsx`): Modify the `services` array
6. **Projects** (`ProjectsPage.tsx`): Replace the `projects` array with your case studies
7. **About** (`AboutPage.tsx`): Update company story and values

**Navigation:**
1. Edit navigation items in `Header.tsx` (both desktop and mobile)
2. Update footer links in `Footer.tsx`
3. Add/remove routes in `App.tsx`

### Changing Colors
Edit the CSS variables in `src/main.css`:

```css
:root {
  --primary: oklch(0.30 0.05 250);     /* Main brand color */
  --accent: oklch(0.65 0.15 195);      /* CTA and highlights */
  --background: oklch(0.98 0.005 250); /* Page background */
}
```

### Updating Content
This template is structured for easy content replacement:

- **Company Name**: Search for "CorpTemplate" and replace globally
- **Logo**: Modify the Building icon in `Header.tsx` or replace with `<img>` tag
- **Contact Info**: Update in `Footer.tsx` and `ContactPage.tsx`
- **News Ticker**: Edit `newsItems` array in `NewsTicker.tsx` (includes text and link for each item)
- **Hero Slides**: Modify `slides` array in `HeroSlider.tsx` (title, slogan, CTA text, link, background)
- **Features**: Update feature cards in `FeaturesSection.tsx`
- **Products**: Edit `products` array in `ProductsPage.tsx`
- **Services**: Modify `services` array in `ServicesPage.tsx`
- **Projects**: Replace `projects` array in `ProjectsPage.tsx`
- **About**: Update company story and values in `AboutPage.tsx`
- **Statistics**: Change the stats numbers on HomePage.tsx
- **Privacy Policy**: Customize privacy practices in `PrivacyPolicyPage.tsx`
- **Terms of Service**: Update terms and legal information in `TermsOfServicePage.tsx`

### UX Enhancements Included

**Cookie Consent Management:**
- GDPR-compliant cookie consent banner on first visit
- Granular control over four cookie categories: Necessary, Functional, Analytics, Marketing
- Persistent preferences using localStorage
- "Cookie Settings" link in footer for preference updates
- Integration with Privacy Policy page
- Reset functionality for testing and demonstrations

**Scroll-to-Top on Navigation:**
The app automatically scrolls to the top of the page when navigating between routes, preventing users from landing in the middle of a new page.

**News Ticker Interactions:**
- **Desktop**: Hover over the ticker to pause the animation; it resumes when you move away
- **Mobile**: Touch and drag the ticker to scrub through items; animation pauses during drag and resumes smoothly after

**Footer Link Visibility:**
Footer links now change from muted gray to foreground color on hover, ensuring they're always clearly visible against the light background.

**Internal Navigation:**
All buttons and links that navigate within the site use react-router-dom's Link component for instant, SPA-style navigation without page reloads.

### Adding Pages
1. Create new page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/layout/Header.tsx`
4. Add footer link in `src/components/layout/Footer.tsx`

### Error Pages
The template includes professional error pages:
- **404 Not Found**: Automatically shown for non-existent routes with helpful navigation links
- **500 Server Error**: Available at `/500` for server-side error handling with troubleshooting tips

### Legal Pages
Included privacy policy and terms of service templates:
- Comprehensive sections covering common legal requirements
- GDPR-ready privacy policy structure
- Easy to customize with your specific policies
- Linked in footer for easy access

### Mobile Navigation
The template includes a fully responsive mobile menu that slides in from the left side. The breakpoint is set at 768px (md breakpoint in Tailwind).

## Available Components

Visit `/components` route to see all available Shadcn/UI components with live examples:
- Buttons (all variants and sizes)
- Form elements (Input, Textarea, Select)
- Badges and labels
- Cards and containers
- Tabs and accordions
- Dialogs and alerts
- Progress indicators
- Avatars and skeletons
- Cookie consent management
- And more...

## SEO & Metadata

The template includes:
- Semantic HTML structure
- Meta description and keywords
- Proper heading hierarchy
- Alt text ready for images
- Open Graph meta tags ready to add

To customize SEO:
1. Update `index.html` meta tags
2. Add Open Graph tags for social sharing
3. Consider adding structured data (JSON-LD)

## Icons

This template uses Phosphor Icons (@phosphor-icons/react):
- Consistent visual style
- Multiple weights available
- Extensive icon library
- No emoji usage (professional appearance)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- IE11 not supported (uses modern CSS and JavaScript)

## Performance

- Vite for fast build times and HMR
- Code splitting with React Router
- Optimized bundle size
- Lazy loading ready

## Deployment

Build for production:

```bash
npm run build
```

The `dist` folder will contain the optimized production build ready for deployment to any static hosting service.

## License

The Spark Template files and resources from GitHub are licensed under the terms of the MIT license, Copyright GitHub, Inc.

## Support

For issues or questions about this template:
- Review the Component Showcase page for usage examples
- Check the PRD.md file for design specifications
- Refer to Shadcn/UI documentation for component details

---

**Template Version**: 1.0.0  
**Last Updated**: 2024  
**Built with**: React, TypeScript, Vite, Tailwind CSS, Shadcn/UI
