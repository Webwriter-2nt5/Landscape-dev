# Verdant Landscapes - Premium Landscaping Portfolio Website

A production-quality demo website for a landscaping company, built with Next.js 15, React 19, and Tailwind CSS.

## Features

- **Modern Next.js App Router** - Latest stable version with server components
- **Tailwind CSS** - No UI libraries, pure utility-first styling
- **Responsive Design** - Mobile-first approach (375px to 1440px+)
- **Smooth Animations** - Scroll-triggered fade-in effects using IntersectionObserver
- **Premium Visual Design**
  - Custom color palette (forest green, gold, sage)
  - Subtle shadows and depth
  - Generous whitespace
  - Clean inline SVG icons
  - Micro-interactions on buttons and cards

## Project Structure

```
.
├── app/
│   ├── layout.jsx          # Root layout with Navbar & Footer
│   ├── globals.css         # Tailwind + global styles
│   ├── page.jsx            # Home page
│   ├── gallery/
│   │   └── page.jsx        # Gallery page
│   └── contact/
│       └── page.jsx        # Contact page
├── components/
│   ├── Navbar.jsx          # Sticky navigation (client)
│   ├── Footer.jsx          # Footer section
│   ├── Hero.jsx            # Hero section with background image (client)
│   ├── TrustBadges.jsx     # Trust indicators
│   ├── ServicesGrid.jsx    # Service cards with scroll animation (client)
│   ├── RecentWork.jsx      # Before/after project showcase (client)
│   ├── Testimonials.jsx    # Customer testimonials (client)
│   ├── CtaBanner.jsx       # CTA section with inline form (client)
│   ├── ContactForm.jsx     # Detailed contact form (client)
│   └── GalleryGrid.jsx     # Gallery with category filters (client)
├── package.json
├── tailwind.config.js      # Custom color palette
└── next.config.js
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Design Philosophy

### Color Palette
- **Primary**: `#2D3B2E` - Deep forest green
- **Background**: `#F7F5EF` - Warm cream
- **Surface**: `#FFFFFF` - Pure white
- **Accent**: `#C9A227` - Warm gold
- **Secondary**: `#6B7A5E` - Sage green-gray
- **Success**: `#8B9E6F` - Soft moss green

### Typography
- **Headings**: Poppins (600/700 weight) - Professional and modern
- **Body**: Inter (400/500 weight) - Clean and readable

### Components

All components use:
- Tailwind utility classes (no custom CSS except globals.css)
- Rounded corners (rounded-xl for cards, rounded-lg for buttons)
- Subtle borders (border-[#E5E1D5])
- Soft shadows (shadow-card, shadow-card-hover)
- Smooth transitions (duration-300, duration-500)

## Key Features

### Responsive
- Mobile-first design
- Tested at 375px, 768px, and 1440px
- Hamburger menu on mobile, horizontal nav on desktop

### Animations
- Hero content fades in on page load
- Sections fade in when scrolled into view (IntersectionObserver)
- Button hover effects with scale and shadow changes
- Form validation errors inline with smooth transitions

### Forms
- Home page inline CTA form
- Dedicated contact page with extended form fields
- Client-side validation (Name and Phone required)
- Success states with error messaging
- No backend calls (demo only)

### Accessibility
- Proper heading hierarchy
- Focus-visible states on all interactive elements
- Alt text on all images
- Semantic HTML with Next.js Link components
- Proper tel: and mailto: links

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design works on all screen sizes
- Progressive enhancement (forms work without JavaScript)

## Deployment

### Vercel (Recommended)
This project is optimized for Vercel and deploys with zero configuration:

```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
- Build: `npm run build`
- Start: `npm start`
- Port: 3000

## Performance
- Next.js Image optimization
- CSS minification via Tailwind
- Client components only where needed
- Server-side rendering for most content
- No unused CSS (Tailwind purges unused utilities)

## Notes

- Phone numbers are functional `tel:` links
- All internal navigation uses Next.js `<Link>` components
- Images use Unsplash URLs for demo purposes
- Contact forms are frontend-only (no email sending)
- No authentication, database, or API routes
- Licensed and ready to deploy

## Support

For questions or issues, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

---

**Built with Next.js 15, React 19, and Tailwind CSS.**
