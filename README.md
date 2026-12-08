# Crumb & Ember — Wood-Fired Artisan Bakery Website

A modern, performant bakery website built with Next.js 15, React 19, TypeScript, and Tailwind CSS v4.

## Features

- **Next.js 15 App Router** with Server Components and Client Components
- **TypeScript** for type safety
- **Tailwind CSS v4** with custom design system (CSS variables)
- **Zustand** for global state management (cart, toasts)
- **Next.js Image Optimization** for performant images
- **Structured Data (Schema.org)** for SEO
- **Accessibility** (WCAG AA compliant)
- **Responsive Design** mobile-first approach

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   ├── menu/              # Menu page with filtering
│   ├── about/             # About page
│   ├── contact/           # Contact & order page
│   ├── checkout/          # Multi-step checkout
│   ├── product/[slug]/    # Product detail pages
│   ├── privacy/           # Privacy policy
│   ├── terms/             # Terms of service
│   ├── globals.css        # Global styles + Tailwind
│   └── sitemap.ts         # Dynamic sitemap generation
├── components/
│   ├── ui/                # Reusable UI components (Button, Toast)
│   ├── layout/            # Layout components (Header, Footer)
│   ├── product/           # Product components (ProductCard, FilterChips)
│   └── cart/              # Cart components (CartPopover)
├── hooks/                 # Custom React hooks (useCart, useToast)
├── lib/
│   ├── data.ts            # Product data, bakery info, content
│   └── utils.ts           # Utility functions (cn, formatPrice, etc.)
└── types/
    └── index.ts           # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

### Linting

```bash
npm run lint
```

## Design System

### Colors

- **Ember**: Warm terracotta/orange tones (`--color-ember-*`)
- **Charcoal**: Deep brown/black tones (`--color-charcoal-*`)
- **Cream**: Warm off-white tones (`--color-cream-*`)

### Typography

- **Display**: Fraunces (serif) - headings, logos
- **Body**: Inter (sans-serif) - body text, UI

### Spacing

Based on 4px grid (0.25rem increments)

## Key Features

### Cart System

- Persistent cart using Zustand + localStorage
- Slide-over cart popover
- Quantity management
- Automatic totals calculation (subtotal, tax, delivery)

### Product Management

- Category filtering (Breads, Pastries, Cakes, Specials)
- Product detail pages with image gallery
- Related products
- Allergen and dietary tags

### Order Flow

1. Browse menu → Add to cart
2. Review cart → Continue to details
3. Enter customer info + pickup time
4. Confirm order → Success page

### SEO & Performance

- Dynamic metadata per page
- Open Graph / Twitter cards
- Schema.org structured data (Bakery, Product)
- Sitemap.xml generation
- Robots.txt
- Image optimization
- Font optimization (next/font)

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy

### Environment Variables

No environment variables required for basic functionality.

## Customization

### Products

Edit `src/lib/data.ts` to modify products, categories, bakery info, testimonials, and values.

### Styling

Modify CSS variables in `src/app/globals.css` under `@theme` to customize colors, fonts, and spacing.

### Content

All text content is in `src/lib/data.ts` or individual page components.

## Accessibility

- Semantic HTML5
- ARIA labels and roles
- Focus management
- Skip links
- Color contrast (WCAG AA)
- Keyboard navigation
- Screen reader support

## License

MIT License - feel free to use for your own bakery!