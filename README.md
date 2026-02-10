# Corporate Website Template

A modern, professional, and fully responsive corporate website template built with React, TypeScript, Vite, Tailwind CSS, and Shadcn/UI. This template is designed to serve as a universal foundation for business websites.

## Features

- **Modern Tech Stack**: Built with React 19, TypeScript, and Vite for optimal performance
- **Professional Design**: Clean, corporate aesthetic with a sophisticated color palette
- **Mobile-First Responsive**: Seamlessly adapts to all screen sizes with special mobile navigation
- **Complete Page Set**: Pre-built pages for Home, About, Products, Services, Projects, and Contact
- **Component Library**: Full integration with Shadcn/UI components
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Production Ready**: Fully functional with no placeholder content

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
   - Reference for developers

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
- Header with sticky navigation
- Mobile slide-in menu from left
- News ticker with auto-scroll
- Hero slider with fade transitions
- Feature cards with hover effects
- Responsive footer with sitemap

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
│   │   ├── Header.tsx          # Main navigation header
│   │   ├── Footer.tsx          # Site footer
│   │   └── NewsTicker.tsx      # Auto-scrolling news banner
│   ├── home/
│   │   ├── HeroSlider.tsx      # Homepage hero carousel
│   │   └── FeaturesSection.tsx # Features grid
│   └── ui/                     # Shadcn/UI components
├── pages/
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ProductsPage.tsx
│   ├── ServicesPage.tsx
│   ├── ProjectsPage.tsx
│   ├── ContactPage.tsx
│   └── ComponentsPage.tsx
├── App.tsx                     # Main app with routing
├── index.css                   # Custom styles
└── main.css                    # Theme configuration
```

## Customization Guide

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
- **Company Name**: Search for "CorpTemplate" and replace globally
- **Logo**: Modify the Building icon in `Header.tsx` or use an image
- **Contact Info**: Update in `Footer.tsx` and `ContactPage.tsx`
- **News Ticker**: Edit messages in `NewsTicker.tsx`
- **Hero Slides**: Modify slides array in `HeroSlider.tsx`

### Adding Pages
1. Create new page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/layout/Header.tsx`
4. Add footer link in `src/components/layout/Footer.tsx`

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
