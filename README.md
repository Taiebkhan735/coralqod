# Coralqod — Application Farm Website & Direct Software Storefront

Coralqod is a production-ready **Next.js (App Router) + TypeScript + Tailwind CSS** website for an organic-tech application farm where software applications (**Seedline**, **SproutFlow**, **Canopy**, **KelpGrid**, **ReefPulse**) are showcased and sold directly with instant license keys and signed downloads.

## 1. Folder Structure

```text
├── prisma/
│   ├── schema.prisma          # PostgreSQL models (User, AppProduct, Release, Order, License, Coupon, Review)
│   └── seed.ts                # Seeds apps, releases, coupons (HARVEST20, SEEDLING10), demo users
├── src/
│   ├── app/
│   │   ├── globals.css        # Organic-tech CSS variables, dark/light tokens, fluid clamp() scale, 8px system
│   │   ├── layout.tsx         # Root layout, Google Fonts, Theme/Motion/Cart providers, JSON-LD
│   │   ├── page.tsx           # Home: WebGL Hero, Marquee, Bento Featured Apps, GSAP Scroll Story, Stats, Pricing, Newsletter
│   │   ├── apps/
│   │   │   ├── page.tsx       # Filterable/searchable App Catalog with animated transitions
│   │   │   └── [slug]/page.tsx# App Detail + Device Mockup Carousel + Changelog + Reviews + FAQ + Sticky CTA
│   │   ├── pricing/page.tsx   # Monthly/Yearly animated pricing tiers
│   │   ├── checkout/          # Checkout form + instant license delivery success page
│   │   ├── dashboard/page.tsx # Customer portal: licenses, downloads, invoices
│   │   ├── admin/page.tsx     # Admin panel: add apps, create coupons, KPIs
│   │   ├── login/page.tsx     # Email/Password + GitHub/Google OAuth
│   │   ├── about/ blog/ contact/ docs/ legal/[slug]/
│   │   ├── not-found.tsx      # Playful animated 404 scene
│   │   ├── sitemap.ts & robots.ts
│   │   └── api/               # Auth, Checkout, Stripe Webhook, Signed Downloads, Coupons, Admin, Newsletter, Contact
│   ├── components/
│   │   ├── layout/            # Navbar, Footer, CartDrawer
│   │   ├── motion/            # HeroSeedScene/Canvas (Three.js), SplitText, MagneticButton, TiltSpotlightCard, CustomCursor, PageTransition, AnimatedCounter, LogoMarquee
│   │   ├── providers/         # ThemeProvider, MotionProvider (Lenis + GSAP), CartProvider
│   │   ├── sections/          # FarmScrollStory (GSAP ScrollTrigger), AppCard, AppDetailClient, NewsletterBox
│   │   └── ui/                # DevicePreview, SkeletonCard
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   └── lib/
│       ├── apps-data.ts       # Full product copy, features, changelogs, FAQs, pricing
│       ├── auth.ts            # NextAuth configuration
│       ├── license.ts         # HMAC license key + signed download token helpers
│       ├── email.ts           # Resend transactional email delivery
│       ├── payment-adapters.ts# Optional SSLCommerz / bKash gateway adapter
│       ├── prisma.ts, seo.ts, stripe.ts, analytics.ts
└── .env.example
```

## 2. Setup Instructions

1. **Install Node.js 20+ & dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Fill in `DATABASE_URL`, `NEXTAUTH_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `LICENSE_SIGNING_SECRET`.
3. **Push Prisma schema & seed the database:**
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```
4. **Run locally:**
   ```bash
   npm run dev
   ```
   Test Stripe webhooks locally with `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.

## 3. Environment Variables

See `.env.example` for the complete list:
- `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`
- `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
- `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASSWD`, `BKASH_APP_KEY`, `BKASH_APP_SECRET`
- `LICENSE_SIGNING_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`

## 4. Vercel Deployment Steps

1. Push the repository to GitHub and import into **Vercel**.
2. Provision a PostgreSQL database (Vercel Postgres / Neon / Supabase) and set `DATABASE_URL`.
3. Add all variables from `.env.example` in Vercel Project Settings.
4. Set Build Command to `npm run build` (runs `prisma generate && next build`).
5. Register `https://your-domain.com/api/webhooks/stripe` in the Stripe Dashboard for `checkout.session.completed`.

## 5. Testing & Launch Checklist

- [ ] **Typecheck & Build:** `npm run typecheck && npm run lint && npm run build` pass with zero errors.
- [ ] **Reduced Motion & Accessibility:** Enable OS "Reduce Motion" and verify `HeroSeedScene` falls back cleanly, keyboard Tab navigation reaches all links/buttons, and dark/light modes pass WCAG AA contrast.
- [ ] **E-Commerce Flow:** Add Seedline to basket, apply `HARVEST20`, complete Stripe test checkout (`4242...`), verify webhook creates Order + License in Postgres and `/checkout/success` renders the license key and working `/api/downloads/...` download.
- [ ] **SEO & Performance:** Check `/sitemap.xml`, `/robots.txt`, Open Graph tags, and Lighthouse (90+ across Performance, Accessibility, Best Practices, SEO).
