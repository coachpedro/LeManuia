# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev      # Start dev server (Turbopack) at localhost:3000
npm run build    # Production build — catches TypeScript errors and static generation issues
npm run lint     # ESLint
npm run start    # Start production server (requires build first)
```

No test framework is configured yet.

## Architecture

Next.js 16 App Router site (React 19, TypeScript, Tailwind CSS v4) for the Le Manuia nonprofit. All source lives under `src/`.

### Routing & Pages

10 pages using file-based routing in `src/app/`:
- `/` — Homepage (static)
- `/about`, `/contact`, `/events`, `/get-involved`, `/impact`, `/resources` — Top-level pages
- `/programs/youth-empowerment`, `/programs/homeownership`, `/programs/housing-stability` — Three program pillar pages
- `/api/donate` and `/api/contact` — API routes (force-dynamic)

Root layout (`src/app/layout.tsx`) wraps all pages with Navbar, Footer, skip-link, and font loading (Fraunces for headings, DM Sans for body via `next/font`).

### Component Organization (`src/components/`)

- **`layout/`** — Navbar (client component with mobile menu, dropdown for Programs) and Footer
- **`sections/`** — Page-level building blocks reused across pages: Hero (home vs page variants), ProgramCards, ImpactStats (animated counters via IntersectionObserver), Testimonials (carousel), CallToAction, EventList, TeamGrid, NewsletterSignup
- **`ui/`** — Primitive components: Button (4 variants, 3 sizes), Card, SectionHeading, Badge, Input, Textarea. All use the `cn()` utility for class merging.
- **`donation/`** — DonationForm and AmountSelector (Stripe integration)

### Data Layer (`src/data/`)

All content is static TypeScript — no CMS or database. Data files export typed arrays/objects: `programs.ts`, `team.ts`, `events.ts`, `testimonials.ts`, `resources.ts`, `stats.ts`, `navigation.ts`. To update site content, edit these files directly.

### Brand System

Colors and fonts are defined as CSS custom properties in `src/app/globals.css` using Tailwind v4's `@theme inline` directive. Use the custom color names directly in Tailwind classes (e.g., `bg-primary`, `text-secondary`, `bg-sand`). Key colors: `primary` (deep ocean #0F3D5E), `secondary` (terracotta #D4622B), `accent` (tropical green #1D7A4E), `sand` (#F5E6D3), `navy` (#0A1628), `coral` (#E87461), plus a warm neutral scale (50-900).

Custom CSS utility classes available in `globals.css`:
- `grain` — SVG noise texture overlay for atmospheric depth
- `gradient-mesh-hero`, `gradient-mesh-warm`, `gradient-mesh-ocean` — Layered radial-gradient backgrounds
- `organic-divider-top`, `organic-divider-bottom` — SVG wave dividers between sections
- `animate-fade-up`, `animate-fade-in`, `animate-float-slow`, `animate-float-slower` — Animation keyframes
- `stagger-1` through `stagger-6` — Animation delay utilities for staggered reveals

Card component supports variants: `default`, `flat`, `featured`, `glass`. SectionHeading supports a `dark` prop for use on colored backgrounds.

### Key Utilities

- `src/lib/utils.ts` — `cn()` function (clsx + tailwind-merge) for conditional class names
- `src/lib/constants.ts` — Site name, contact info, social links, donation amounts
- `src/lib/stripe.ts` — Client-side Stripe loader

### Stripe Integration

The donate API route (`src/app/api/donate/route.ts`) lazily initializes Stripe via `require()` to avoid build-time errors when keys aren't set. It handles both one-time PaymentIntents and monthly subscriptions via Checkout Sessions. The client-side DonationForm currently simulates payment — Stripe Elements integration needs the publishable key configured in `.env.local`.

### Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — Stripe publishable key (client-side)
- `STRIPE_SECRET_KEY` — Stripe secret key (server-side only)
- `RESEND_API_KEY` — For contact form email delivery (not yet wired up)

## Conventions

- Client components use `"use client"` directive at top of file; server components are the default
- All pages export `metadata` (or use `generateMetadata`) for SEO — follow the `title`/`description` pattern in existing pages
- Icons come from `lucide-react` exclusively
- Forms use `react-hook-form` + `zod` (resolvers installed but most forms use simple state currently)
- The `cn()` helper should be used whenever combining conditional Tailwind classes
- Accessibility: all interactive elements need visible focus states, form inputs need labels, images need alt text
