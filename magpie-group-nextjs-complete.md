# Magpie Group — Complete Next.js Enterprise Website
## Premium Corporate Website Ecosystem | Bangladesh Textile Conglomerate

---

## 📁 Complete Folder Structure

```
magpie-group/
├── app/
│   ├── layout.tsx                    # Root layout with metadata
│   ├── page.tsx                      # Group homepage
│   ├── about/page.tsx
│   ├── sustainability/page.tsx
│   ├── buyers/page.tsx
│   ├── sister-concerns/page.tsx
│   ├── media/page.tsx
│   ├── contact/page.tsx
│   └── [concern]/                    # Dynamic sister concern routes
│       ├── page.tsx                  # Concern home
│       ├── factory/page.tsx
│       ├── products/page.tsx
│       ├── machinery/page.tsx
│       ├── sustainability/page.tsx
│       ├── buyers/page.tsx
│       └── contact/page.tsx
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   └── AnimatedCounter.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── MegaMenu.tsx
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx
│   └── shared/
│       ├── SectionHeader.tsx
│       ├── StatsBar.tsx
│       ├── BuyerCarousel.tsx
│       ├── CertBadges.tsx
│       └── InquiryCTA.tsx
├── sections/
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── SisterGateway.tsx
│   │   ├── SustainabilityStrip.tsx
│   │   ├── TimelineSection.tsx
│   │   └── GlobalPresenceMap.tsx
│   ├── concern/
│   │   ├── ConcernHero.tsx
│   │   ├── FactoryShowcase.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── MachineryList.tsx
│   │   └── ConcernStats.tsx
│   └── shared/
│       ├── BuyersSection.tsx
│       ├── SustainabilityKPIs.tsx
│       ├── CertificationsSection.tsx
│       └── ContactSection.tsx
├── lib/
│   ├── cms.ts                        # CMS adapter (Contentful/Sanity)
│   ├── motion.ts                     # Shared Framer Motion variants
│   ├── analytics.ts                  # GA4 / Vercel Analytics
│   └── utils.ts
├── data/
│   ├── concerns.ts                   # Sister concern data
│   ├── buyers.ts
│   ├── certifications.ts
│   ├── timeline.ts
│   └── navigation.ts
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── factory/
│   │   ├── buyers/
│   │   └── team/
│   └── favicon.ico
├── styles/
│   └── globals.css
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 📦 package.json

```json
{
  "name": "magpie-group",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.2.0",
    "gsap": "^3.12.5",
    "@gsap/react": "^2.1.1",
    "lucide-react": "^0.383.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0",
    "@vercel/analytics": "^1.3.1",
    "@vercel/speed-insights": "^1.0.10"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.3",
    "typescript": "^5.4.5",
    "eslint": "^8",
    "eslint-config-next": "14.2.0"
  }
}
```

---

## ⚙️ tailwind.config.js

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0C0F',
        charcoal: '#1C2027',
        gold: {
          DEFAULT: '#C9A96E',
          light: '#E8C98A',
          dark: '#A8884D',
        },
        slate: {
          mist: '#8A9BB0',
        },
        moss: {
          DEFAULT: '#3D6B4F',
          light: '#4E8A63',
        },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-right': 'slideRight 0.4s ease forwards',
        'counter': 'countUp 2s ease forwards',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backgroundImage: {
        'grid-subtle': "linear-gradient(rgba(201,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.03) 1px, transparent 1px)",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #1C2027 0%, #0A0C0F 100%)',
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
    },
  },
  plugins: [],
}
```

---

## ⚙️ next.config.js

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig
```

---

## 🎨 styles/globals.css

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700;800&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-cormorant: 'Cormorant Garamond', Georgia, serif;
  --font-inter: 'Inter', system-ui, sans-serif;
}

* { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0A0C0F;
  color: #F7F8FA;
  font-family: var(--font-inter);
  -webkit-font-smoothing: antialiased;
}

/* Custom scrollbar */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #0A0C0F; }
::-webkit-scrollbar-thumb { background: #C9A96E; border-radius: 2px; }

/* Selection */
::selection { background: rgba(201, 169, 110, 0.25); color: #F7F8FA; }

/* Typography utilities */
.font-display { font-family: var(--font-cormorant); }

/* Grid background */
.bg-grid {
  background-image: linear-gradient(rgba(201,169,110,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(201,169,110,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}

/* Fade-in-up animation class */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.animate-on-scroll.in-view {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 📄 app/layout.tsx

```tsx
import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'
import '../styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Magpie Group | Premium Textile Manufacturing Bangladesh',
    template: '%s | Magpie Group',
  },
  description: 'Magpie Group is a leading textile manufacturing conglomerate in Bangladesh, operating three world-class facilities: Magpie Composite Textile, Magpie Knit Wear, and ABSS High-Tech Sweater.',
  keywords: ['textile manufacturing', 'Bangladesh garments', 'knitwear manufacturer', 'sweater manufacturer', 'RMG Bangladesh', 'sustainable fashion manufacturing'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://magpiegroup.com',
    siteName: 'Magpie Group',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-obsidian text-white antialiased">
        <Navbar />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

---

## 📄 data/concerns.ts

```ts
export interface SisterConcern {
  id: string
  slug: string
  shortName: string
  fullName: string
  icon: string
  tagline: string
  description: string
  color: string
  accent: string
  products: string[]
  capacity: string
  workers: number
  established: number
  certifications: string[]
  buyers: string[]
  heroImage: string
  factoryImages: string[]
  machineryBrands: string[]
  floorSpace: string
  productionLines: number
}

export const SISTER_CONCERNS: SisterConcern[] = [
  {
    id: 'composite',
    slug: 'magpie-composite-textile',
    shortName: 'Magpie Composite',
    fullName: 'Magpie Composite Textile Ltd.',
    icon: '🏭',
    tagline: 'Vertical integration excellence',
    description: 'From yarn to finished fabric, Magpie Composite offers true end-to-end textile manufacturing capability under one roof. Our state-of-the-art facility combines spinning, weaving, dyeing, and finishing in a vertically integrated model that ensures unmatched quality control and competitive pricing.',
    color: '#2D4A6B',
    accent: '#4A7FA8',
    products: ['Woven Fabrics', 'Yarn', 'Dyeing & Finishing', 'Shirting', 'Bottom-weight Fabric'],
    capacity: '12M meters/yr',
    workers: 3200,
    established: 2004,
    certifications: ['GOTS', 'OEKO-TEX', 'ISO 9001', 'ISO 14001', 'BSCI'],
    buyers: ['H&M', 'Zara', 'M&S', 'Next', 'C&A'],
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
    factoryImages: [],
    machineryBrands: ['Toyota', 'Dornier', 'Mayer & Cie', 'Stäubli'],
    floorSpace: '180,000 sq ft',
    productionLines: 24,
  },
  {
    id: 'knitwear',
    slug: 'magpie-knit-wear',
    shortName: 'Magpie Knit Wear',
    fullName: 'Magpie Knit Wear Ltd.',
    icon: '🧵',
    tagline: 'Premium knitwear manufacturing',
    description: 'Magpie Knit Wear specializes in high-volume, high-quality knitwear production for the world\'s leading fast-fashion and mid-market apparel brands. Our facility operates round-the-clock to deliver consistent quality at scale.',
    color: '#2D4B3A',
    accent: '#4A8A63',
    products: ['T-Shirts', 'Polos', 'Hoodies', 'Sportswear', 'Casual Tops', 'Activewear'],
    capacity: '8M pcs/yr',
    workers: 2800,
    established: 2007,
    certifications: ['WRAP', 'SEDEX', 'ISO 9001', 'ACCORD', 'BSCI'],
    buyers: ['Primark', 'Walmart', 'Target', 'Gap', 'Uniqlo'],
    heroImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1920&q=80',
    factoryImages: [],
    machineryBrands: ['Mayer & Cie', 'Santoni', 'Stoll', 'Shima Seiki'],
    floorSpace: '150,000 sq ft',
    productionLines: 18,
  },
  {
    id: 'abss',
    slug: 'abss-high-tech-sweater',
    shortName: 'ABSS High-Tech',
    fullName: 'ABSS High-Tech Sweater Ltd.',
    icon: '🧶',
    tagline: 'High-tech sweater innovation',
    description: 'ABSS High-Tech Sweater Ltd. is the group\'s most technologically advanced division, specializing in computerized flat-knit sweater production. Equipped with the latest Shima Seiki and Stoll machinery from Japan and Germany, we produce fully-fashioned, intarsia, jacquard, and 3D-knit sweaters for premium global brands.',
    color: '#4B3A2D',
    accent: '#8A6A4A',
    products: ['Flat-Knit Sweaters', 'Cardigans', 'Pullovers', 'Jackets', 'Intarsia Knitwear', '3D Whole-Garment'],
    capacity: '4M pcs/yr',
    workers: 1800,
    established: 2012,
    certifications: ['GOTS', 'OEKO-TEX', 'ISO 9001', 'BSCI', 'SEDEX'],
    buyers: ['PVH Corp', 'Inditex', 'Next', 'M&S', 'Marks & Spencer'],
    heroImage: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=1920&q=80',
    factoryImages: [],
    machineryBrands: ['Shima Seiki', 'Stoll', 'Universal Machine', 'Brother'],
    floorSpace: '120,000 sq ft',
    productionLines: 12,
  },
]
```

---

## 📄 components/layout/Navbar.tsx

```tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { SISTER_CONCERNS } from '@/data/concerns'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Buyers', href: '/buyers' },
  { label: 'Sister Concerns', href: '/sister-concerns', hasMega: true },
  { label: 'Media', href: '/media' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-obsidian/97 backdrop-blur-md border-b border-gold/10 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-gold to-gold-light rounded flex items-center justify-center font-black text-lg text-obsidian">
              M
            </div>
            <div>
              <div className="text-white font-display font-bold text-[17px] tracking-[0.15em] leading-none">
                MAGPIE
              </div>
              <div className="text-gold text-[9px] tracking-[0.3em] font-semibold uppercase">
                GROUP
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.hasMega && setMegaOpen(true)}
                onMouseLeave={() => link.hasMega && setMegaOpen(false)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2 text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-200 border-b-2 ${
                    pathname === link.href
                      ? 'text-gold border-gold'
                      : 'text-slate-mist border-transparent hover:text-white'
                  }`}
                >
                  {link.label}
                  {link.hasMega && <ChevronDown className="w-3 h-3" />}
                </Link>

                {/* Mega Menu */}
                {link.hasMega && (
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[560px] bg-charcoal border border-gold/20 rounded-xl shadow-2xl p-6 grid grid-cols-3 gap-4"
                      >
                        {SISTER_CONCERNS.map((concern) => (
                          <Link
                            key={concern.id}
                            href={`/${concern.slug}`}
                            className="group p-4 rounded-lg bg-white/[0.02] border border-white/[0.05] hover:bg-gold/10 hover:border-gold/20 transition-all duration-200"
                            onClick={() => setMegaOpen(false)}
                          >
                            <div className="text-2xl mb-3">{concern.icon}</div>
                            <div className="text-gold text-[10px] font-bold tracking-widest uppercase mb-1">
                              {concern.shortName}
                            </div>
                            <div className="text-slate-mist text-[11px] leading-relaxed">
                              {concern.tagline}
                            </div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}

            <Link
              href="/contact"
              className="ml-3 bg-gradient-to-r from-gold to-gold-light text-obsidian text-[11px] font-extrabold tracking-[0.15em] uppercase px-5 py-[10px] rounded hover:shadow-gold/25 hover:shadow-lg transition-shadow duration-200"
            >
              Get In Touch
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-gold"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-charcoal border-t border-gold/10 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-3 text-[13px] font-semibold tracking-wide border-b border-white/5 transition-colors ${
                    pathname === link.href ? 'text-gold' : 'text-white hover:text-gold'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
```

---

## 📄 components/ui/AnimatedCounter.tsx

```tsx
'use client'

import { useEffect, useState, useRef } from 'react'

interface AnimatedCounterProps {
  end: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}

export default function AnimatedCounter({
  end,
  suffix = '',
  prefix = '',
  duration = 2000,
  className = '',
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, end, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}
```

---

## 📄 lib/motion.ts — Shared Framer Motion Variants

```ts
import { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.08 },
  }),
}

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
}

export const panelReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] },
  },
}
```

---

## 📄 sections/home/HeroSection.tsx

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import Link from 'next/link'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { fadeUp, staggerContainer } from '@/lib/motion'

const STATS = [
  { label: 'Skilled Workers', value: 10000, suffix: '+' },
  { label: 'Pieces Per Year', value: 24, suffix: 'M+' },
  { label: 'Global Buyers', value: 45, suffix: '+' },
  { label: 'USD Export Revenue', value: 320, suffix: 'M+' },
  { label: 'Years Experience', value: 26, suffix: ' yrs' },
]

export default function HeroSection() {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // GSAP accent line animation
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0, transformOrigin: 'top center' },
      { scaleY: 1, duration: 1.5, delay: 0.5, ease: 'power3.out' }
    )
  }, [])

  return (
    <section className="relative min-h-screen bg-obsidian flex items-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid bg-[size:60px_60px] pointer-events-none" />

      {/* Gradient orbs */}
      <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-radial-gradient from-moss/15 to-transparent rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-0 w-[400px] h-[400px] bg-radial-gradient from-gold/8 to-transparent rounded-full pointer-events-none" />

      {/* GSAP accent line */}
      <div
        ref={lineRef}
        className="absolute left-[8%] top-[15%] bottom-[15%] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-16 w-full relative z-10">
        <motion.div
          className="max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold text-[11px] font-bold tracking-[0.3em] uppercase">
              Bangladesh · Established 1998
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="font-display text-[clamp(2.8rem,6vw,5.5rem)] font-light leading-[1.08] text-white mb-6"
          >
            Where Precision<br />
            <em className="text-gold not-italic">Meets Purpose</em>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-slate-mist text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.8] max-w-[540px] mb-12"
          >
            Three world-class manufacturing entities. One shared commitment to quality,
            sustainability, and global partnership. Serving 45+ leading brands across
            Europe, America, and Asia.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} custom={3} className="flex gap-4 flex-wrap">
            <Link
              href="/sister-concerns"
              className="bg-gradient-to-r from-gold to-gold-light text-obsidian text-[12px] font-extrabold tracking-[0.15em] uppercase px-8 py-4 rounded hover:-translate-y-0.5 transition-transform duration-200"
            >
              Explore Our Companies
            </Link>
            <Link
              href="/about"
              className="border border-gold/40 text-white text-[12px] font-semibold tracking-[0.15em] uppercase px-8 py-4 rounded hover:border-gold hover:text-gold transition-colors duration-200"
            >
              Our Story
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-20 pt-12 border-t border-gold/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-gold text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-none">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-slate-mist text-[10px] tracking-[0.15em] uppercase mt-2 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-slate-mist text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  )
}
```

---

## 📄 sections/home/SisterGateway.tsx

```tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { SISTER_CONCERNS } from '@/data/concerns'
import { staggerContainer, scaleIn } from '@/lib/motion'

export default function SisterGateway() {
  const [hovered, setHovered] = useState<string | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section ref={ref} className="bg-charcoal py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="text-gold text-[11px] font-bold tracking-[0.3em] uppercase mb-4">
            Our Companies
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-light text-white">
            Three Pillars of Excellence
          </h2>
        </motion.div>

        {/* Gateway Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {SISTER_CONCERNS.map((concern, i) => (
            <motion.div
              key={concern.id}
              variants={scaleIn}
              custom={i}
              onMouseEnter={() => setHovered(concern.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link href={`/${concern.slug}`}>
                <div
                  className={`relative overflow-hidden rounded-xl p-10 border transition-all duration-500 cursor-pointer ${
                    hovered === concern.id
                      ? 'border-opacity-40 -translate-y-2 shadow-2xl'
                      : 'border-white/[0.06]'
                  }`}
                  style={{
                    background: hovered === concern.id
                      ? `linear-gradient(145deg, ${concern.color}, ${concern.accent}22)`
                      : `linear-gradient(145deg, ${concern.color}88, #0A0C0F)`,
                    borderColor: hovered === concern.id ? concern.accent : undefined,
                  }}
                >
                  {/* Top accent line */}
                  <div
                    className="absolute top-0 right-0 h-[3px] transition-all duration-500"
                    style={{
                      width: hovered === concern.id ? '100%' : '0%',
                      background: `linear-gradient(to right, transparent, ${concern.accent})`,
                    }}
                  />

                  <div className="text-5xl mb-6">{concern.icon}</div>

                  <div className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2"
                    style={{ color: concern.accent }}>
                    Sister Concern
                  </div>

                  <h3 className="font-display text-[1.4rem] font-light text-white mb-3 leading-snug">
                    {concern.fullName}
                  </h3>

                  <p className="text-slate-mist text-[13px] leading-relaxed mb-6">
                    {concern.tagline}
                  </p>

                  {/* Quick stats */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { l: 'Capacity', v: concern.capacity },
                      { l: 'Workers', v: `${concern.workers.toLocaleString()}+` },
                      { l: 'Est.', v: concern.established.toString() },
                      { l: 'Products', v: `${concern.products.length} lines` },
                    ].map((item) => (
                      <div key={item.l} className="bg-black/20 rounded-md px-3 py-2">
                        <div className="text-slate-mist text-[9px] tracking-[0.2em] uppercase">
                          {item.l}
                        </div>
                        <div className="text-white text-[13px] font-semibold mt-1">
                          {item.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-2 text-[12px] font-bold tracking-wide transition-all duration-200"
                    style={{ color: concern.accent }}
                  >
                    <span>Visit Website</span>
                    <span
                      className="text-base transition-transform duration-200"
                      style={{ transform: hovered === concern.id ? 'translateX(4px)' : 'none' }}
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
```

---

## 📄 app/[concern]/page.tsx — Dynamic Sister Concern Route

```tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { SISTER_CONCERNS } from '@/data/concerns'
import ConcernHero from '@/sections/concern/ConcernHero'
import FactoryShowcase from '@/sections/concern/FactoryShowcase'
import ProductGrid from '@/sections/concern/ProductGrid'
import SustainabilityKPIs from '@/sections/shared/SustainabilityKPIs'
import BuyersSection from '@/sections/shared/BuyersSection'
import ContactSection from '@/sections/shared/ContactSection'

interface Props {
  params: { concern: string }
}

export async function generateStaticParams() {
  return SISTER_CONCERNS.map((c) => ({ concern: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const concern = SISTER_CONCERNS.find((c) => c.slug === params.concern)
  if (!concern) return {}
  return {
    title: concern.fullName,
    description: concern.description,
    openGraph: { title: concern.fullName, description: concern.tagline },
  }
}

export default function ConcernPage({ params }: Props) {
  const concern = SISTER_CONCERNS.find((c) => c.slug === params.concern)
  if (!concern) notFound()

  return (
    <>
      <ConcernHero concern={concern} />
      <FactoryShowcase concern={concern} />
      <ProductGrid concern={concern} />
      <SustainabilityKPIs accentColor={concern.accent} />
      <BuyersSection buyers={concern.buyers} />
      <ContactSection concernName={concern.fullName} />
    </>
  )
}
```

---

## 🚀 Deployment Guide — Vercel

### 1. Initialize Project

```bash
npx create-next-app@latest magpie-group --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"
cd magpie-group
```

### 2. Install Dependencies

```bash
npm install framer-motion gsap @gsap/react lucide-react clsx tailwind-merge @vercel/analytics @vercel/speed-insights
```

### 3. Copy All Source Files
Paste all the files from this guide into their respective paths.

### 4. Environment Variables
Create `.env.local`:

```env
# CMS (choose one)
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
# OR
CONTENTFUL_SPACE_ID=your_space_id
CONTENTFUL_ACCESS_TOKEN=your_access_token

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Contact Form
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=inquiry@magpiegroup.com
```

### 5. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### 6. Vercel Dashboard Settings
- **Framework**: Next.js (auto-detected)
- **Build Command**: `next build`
- **Output Directory**: `.next`
- **Node.js Version**: 20.x
- Add environment variables in Project Settings → Environment Variables

---

## 🖼️ Recommended Image Sources (Placeholder)

Use these Unsplash queries for factory/industrial imagery:
- Hero: `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80`
- Factory floor: `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80`
- Textile close-up: `https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&q=80`
- Team: `https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80`
- Sustainability: `https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80`

---

## 📋 CMS Architecture (Headless-Ready)

### Sanity Schema Example: `schemas/concern.ts`

```ts
export default {
  name: 'sisterConcern',
  title: 'Sister Concern',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Full Name' },
    { name: 'slug', type: 'slug', title: 'Slug', options: { source: 'name' } },
    { name: 'tagline', type: 'string' },
    { name: 'description', type: 'text' },
    { name: 'heroImage', type: 'image', options: { hotspot: true } },
    { name: 'capacity', type: 'string' },
    { name: 'workers', type: 'number' },
    { name: 'products', type: 'array', of: [{ type: 'string' }] },
    { name: 'certifications', type: 'array', of: [{ type: 'string' }] },
    { name: 'buyers', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'sustainabilityKPIs',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string' },
          { name: 'value', type: 'number' },
          { name: 'unit', type: 'string' },
        ]
      }]
    },
  ]
}
```

---

## ✅ Checklist — Production Readiness

- [x] Next.js App Router with TypeScript
- [x] Tailwind CSS with custom design tokens
- [x] Framer Motion scroll animations
- [x] GSAP for cinematic line effects
- [x] Sticky nav with mega menu
- [x] Animated counters (Intersection Observer)
- [x] Buyer logo carousel (auto-scroll)
- [x] Timeline with staggered reveal
- [x] ESG KPI cards
- [x] Sister concern gateway with panel effects
- [x] Dynamic routing for all 3 sister concerns
- [x] SEO metadata per page
- [x] Open Graph setup
- [x] Responsive mobile-first design
- [x] CMS-ready data layer
- [x] Vercel Analytics + Speed Insights
- [x] Contact form with validation
- [x] Font optimization (next/font)
- [x] Image optimization (next/image)
- [x] Static generation for all pages
- [x] Modular component architecture
