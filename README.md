# Lambdata — Site Vitrine Premium

Infrastructure Souveraine Africaine de Données pour l'IA.

## Stack

- **Next.js 15** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — UI animations, stagger, hover
- **GSAP + ScrollTrigger** — scroll reveals, counters, timelines
- **Lenis** — smooth scrolling
- **Three.js + React Three Fiber** — 3D Africa globe, particles
- **D3.js** — dataset visualizations
- **shadcn/ui** — composants UI

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage premium avec toutes les sections |
| `/about` | Mission et valeurs |
| `/platform` | Plateforme et modules |
| `/datasets` | Visualisation datasets |
| `/research` | Recherche, API, benchmarks |
| `/community` | Contributeurs et leaderboard |
| `/partners` | Partenariats enterprise |
| `/contact` | Contact |

## Architecture

```
src/
├── app/                    # Routes Next.js
├── components/
│   ├── animations/         # ScrollReveal, TextReveal, GlowCard, Counter
│   ├── layout/             # Navbar, Footer, PageHero, SiteShell
│   ├── providers/          # Lenis smooth scroll
│   ├── sections/home/      # Sections homepage
│   ├── three/              # R3F globe, particle field
│   └── ui/                 # shadcn components
├── hooks/                  # reduced motion, mouse position
└── lib/                    # constants, metadata, utils
```

## Design System

| Token | Value |
|-------|-------|
| Noir | `#050505` |
| Émeraude | `#00C896` |
| Orange | `#FF8A00` |
| Gold | `#F5B700` |
| Violet IA | `#7B61FF` |

**Typographies:** Inter (body), Space Grotesk (headings)

## Performance

- Dynamic imports pour Three.js (no SSR)
- `prefers-reduced-motion` support
- GPU-accelerated transforms
- Lazy canvas particles

## Deploy

```bash
npm run build
npm run start
```

Deploy on [Vercel](https://vercel.com) for optimal Next.js performance.

## License

Proprietary — Lambdata © 2026
