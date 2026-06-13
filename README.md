# PURA Juices — Production-Ready Next.js E-Commerce

A premium cold-pressed juice and smoothie store built with Next.js 15, React 19, TypeScript, and Tailwind CSS. Features a sleek black-and-white monochrome design with full e-commerce functionality.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3 with dark mode
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Toast Notifications**: react-hot-toast
- **Fonts**: Playfair Display (serif headings) + Inter (body)

## Getting Started

### Prerequisites

- Node.js 20+ (LTS)
- npm, yarn, or pnpm

### Installation

```bash
# Clone or download the project
cd juice-store

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
juice-store/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (fonts, providers, header/footer)
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles + Tailwind directives
│   ├── providers.tsx           # Client providers (cart, theme, toasts)
│   ├── not-found.tsx           # 404 page
│   ├── loading.tsx             # Loading state
│   ├── products/
│   │   ├── page.tsx            # Products listing (server component)
│   │   └── [id]/
│   │       ├── page.tsx        # Product detail (server component + SEO)
│   │       └── ProductDetailClient.tsx  # Interactive add-to-cart (client)
│   ├── cart/
│   │   └── page.tsx            # Shopping cart (client)
│   ├── checkout/
│   │   └── page.tsx            # Multi-step checkout (client)
│   ├── categories/
│   │   └── [slug]/page.tsx     # Category pages (server + static params)
│   ├── about/
│   │   └── page.tsx            # About / Our Story page
│   ├── contact/
│   │   └── page.tsx            # Contact form page
│   └── auth/
│       ├── login/page.tsx      # Sign in page
│       └── signup/page.tsx     # Sign up page
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Sticky header with search, cart, theme toggle
│   │   └── Footer.tsx          # Footer with links, contact, social
│   ├── ui/
│   │   ├── Button.tsx          # Reusable button (primary/secondary/ghost)
│   │   ├── Badge.tsx           # Product/category badge
│   │   ├── StarRating.tsx      # Star rating display
│   │   └── Input.tsx           # Form input with label and error handling
│   ├── home/
│   │   ├── HeroSlider.tsx      # Auto-playing hero slider
│   │   ├── FeaturedProducts.tsx # Featured product grid
│   │   ├── BrandIntro.tsx      # Brand story + values + stats
│   │   ├── Newsletter.tsx      # Email signup section
│   │   └── CategoryShowcase.tsx # Category grid
│   └── products/
│       ├── ProductCard.tsx     # Product card (grid + list modes)
│       ├── ProductFilters.tsx  # Filter sidebar (categories, price, rating)
│       └── ProductsClient.tsx  # Client-side product filtering + pagination
├── data/
│   ├── products.ts             # 15 products + 6 categories (mock data)
│   └── reviews.ts              # Sample product reviews
├── lib/
│   ├── utils.ts                # cn(), formatPrice(), etc.
│   ├── cart-context.tsx        # Cart state (useReducer + localStorage)
│   └── theme-context.tsx       # Dark/light mode with localStorage
└── types/
    └── index.ts                # TypeScript interfaces for all data models
```

## Features

### Implemented
- **Homepage**: Hero slider (3 slides, auto-play), featured products, brand intro, category showcase, newsletter
- **Products Page**: Grid/list view toggle, search, filter by category/price/rating, sort, load more pagination
- **Product Detail**: Image gallery, size selector, quantity picker, add to cart, related products, reviews
- **Shopping Cart**: Add/remove/update items, promo codes (FRESH10, JUICE20, WELCOME15), price breakdown
- **Checkout**: Multi-step (info → payment → success), form validation, order confirmation
- **Categories**: Dedicated pages for all 6 categories
- **About**: Brand story, timeline, values, team
- **Contact**: Contact form with validation, map placeholder
- **Auth**: Login and signup forms with validation and UX feedback
- **Dark Mode**: System preference detection + manual toggle, persisted to localStorage
- **SEO**: Metadata, Open Graph tags, semantic HTML, breadcrumbs on product pages
- **Accessibility**: ARIA labels, keyboard navigation, focus styles, skip-to-content link
- **Responsive**: Mobile-first, fully responsive across all breakpoints

### Promo Codes (for testing)
- `FRESH10` — 10% off
- `JUICE20` — 20% off
- `WELCOME15` — 15% off

## Data & Images

Product data lives in `data/products.ts`. Images use [Picsum Photos](https://picsum.photos) as placeholder images (consistent per seed, safe for demos).

**To use real product images**: Replace the `images` arrays in `data/products.ts` with your actual image URLs, and update the `remotePatterns` in `next.config.ts` if hosting on a different domain.

## Connecting to a Real Backend

The project is structured for easy database integration:

1. **Prisma + PostgreSQL**: Replace `data/products.ts` imports with Prisma client calls in server components
2. **Headless CMS** (Contentful, Sanity, etc.): Swap data file imports for CMS API calls
3. **Authentication**: Replace the mock auth pages with NextAuth.js or Clerk
4. **Payments**: Integrate Stripe by replacing the checkout form's `handlePlaceOrder` with a real Stripe payment intent

## Customisation

### Brand Colors
The design uses Tailwind's black/white/zinc palette. To add an accent color, update `tailwind.config.ts`:

```ts
theme: {
  extend: {
    colors: {
      brand: '#your-color',
    },
  },
}
```

### Products
Edit `data/products.ts` to add, remove, or modify products. The TypeScript interfaces in `types/index.ts` will guide you on required fields.

### Categories
Edit the `categories` array in `data/products.ts` and ensure each product's `category` field references a valid category.

## License

MIT — free to use for personal and commercial projects.
