export function NewsTicker() {
  const news = [
    'Welcome to our new corporate website template',
    'Now featuring mobile-first responsive design',
    'Built with React, TypeScript, and Tailwind CSS',
    'Fully customizable and production-ready',
    'Contact us for enterprise solutions',
  ]

  return (
    <div className="bg-accent text-accent-foreground overflow-hidden border-b">
      <div className="relative flex h-10 items-center">
        <div className="flex gap-8 animate-scroll whitespace-nowrap">
          {[...news, ...news].map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-sm font-medium">{item}</span>
              <span className="text-accent-foreground/40">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
