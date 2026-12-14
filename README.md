# Tanmay Chaudhari Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-f97316.svg)](./LICENSE)

Personal portfolio of an AI / Software Engineer, built with Next.js 15, React 19 and TypeScript.

**Live:** [tanmaychaudhari.vercel.app](https://tanmaychaudhari.vercel.app)

## Design

The site uses an editorial, engineering-notebook style called **Field Notes**:

- **Palette:** warm graphite in dark mode and warm paper in light mode, with one signal-orange accent and a cool cyan for details. All colors are oklch CSS variables.
- **Type:** Instrument Serif for display headings (with italic accents), Inter for body text, JetBrains Mono for labels and metadata.
- **Layout:** numbered section headers (`§ 01`) with a left label rail and hairline rules. Experience is laid out like a spec sheet, and the hero has a bordered three-cell "proof" strip of key numbers.
- **Background:** a fixed dot grid with soft glows. Only the oversized glow field sways, on a bounded sine path, so the background never leaves an empty band when you scroll.

## Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **Language:** TypeScript (strict)
- **Styling:** hand-written CSS in `app/globals.css` (CSS custom properties, oklch colors). Tailwind is installed but barely used.
- **Fonts:** Instrument Serif, Inter and JetBrains Mono, self-hosted with `next/font/local` from `@fontsource` packages, so builds never need to reach Google Fonts
- **Motion:** Lenis smooth scroll, IntersectionObserver reveals, line-mask word reveals on headings, hand-drawn SVG underlines
- **Contact:** EmailJS (`@emailjs/browser` v4)
- **Deployment:** Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If port 3000 is taken, Next.js uses the next free port.

Append `?nointro` to the URL to skip the preloader animation, for example `http://localhost:3000/?nointro`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your EmailJS keys:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these from [emailjs.com](https://emailjs.com), under Email Services, Email Templates and Account.

### EmailJS template variables

| Variable | Value |
|---|---|
| `{{name}}` | Sender's name |
| `{{from_name}}` | Sender's name (From Name field) |
| `{{email}}` | Sender's email (Reply To field) |
| `{{from_email}}` | Sender's email (From Email field) |
| `{{message}}` | Message body |
| `{{title}}` | Auto-generated subject line |

## Project Structure

```
port/
├── app/
│   ├── layout.tsx              # Root layout, fonts, SEO metadata
│   ├── page.tsx                # Page orchestrator (theme, scroll-reveal, modals)
│   ├── globals.css             # All styles: Field Notes theme, dark/light, animations
│   ├── icon.svg                # Favicon
│   └── opengraph-image.tsx     # Generated social preview image
├── components/
│   ├── Preloader.tsx           # Intro animation (skip with ?nointro)
│   ├── Aurora.tsx              # Fixed dot-grid + glow background
│   ├── SmoothScroll.tsx        # Lenis smooth scrolling
│   ├── Cursor.tsx              # Custom cursor
│   ├── Reveal.tsx              # Line-mask word reveal for headings (staggered, word-safe wrapping)
│   ├── Underline.tsx           # Hand-drawn pen-stroke underline for accent words
│   ├── useRevealTrigger.ts     # Shared trigger for Reveal/Underline: in view, on load, or after the intro
│   ├── Nav.tsx                 # Floating nav with scroll-spy
│   ├── Hero.tsx                # Intro statement + proof strip
│   ├── Ticker.tsx              # Marquee of role/focus tags
│   ├── Stats.tsx               # Animated stat counters
│   ├── About.tsx               # About + focus areas
│   ├── Education.tsx           # M.S. & B.Tech cards
│   ├── Experience.tsx          # Work experience (spec-sheet rows)
│   ├── Projects.tsx            # Project cards with animated visuals
│   ├── Research.tsx            # Published research papers
│   ├── Skills.tsx              # Tech stack: six grouped cards in a 3 × 2 grid
│   ├── Contact.tsx             # Contact form (EmailJS)
│   ├── Footer.tsx
│   ├── FloatingCompanion.tsx   # Roaming bot mascot (scroll-driven)
│   ├── ResumeModal.tsx         # In-page resume viewer
│   ├── CommandPalette.tsx      # ⌘K / Ctrl+K navigation
│   ├── Constellation.tsx       # (currently unused)
│   ├── Icons.tsx               # SVG icon library
│   └── visuals/                # Animated SVG visual per project card
│       ├── OptimusDBVisual.tsx
│       ├── RateLimiterVisual.tsx
│       ├── LocalInferenceVisual.tsx
│       ├── FSDPVisual.tsx
│       ├── PrometheusVisual.tsx
│       ├── BrowserIsolationVisual.tsx
│       ├── RAGVisual.tsx
│       ├── VisionRAGVisual.tsx
│       └── TrustIDVisual.tsx
├── public/
│   ├── resume.pdf              # Resume served at /resume.pdf
│   └── me.jpg                  # Profile photo
├── .env.example                # EmailJS key template
├── .env.local                  # EmailJS keys (not committed)
└── LICENSE                     # MIT
```

## Sections

| # | Section | Component |
|---|---|---|
| 01 | About | `About.tsx` |
| 02 | Education | `Education.tsx` |
| 03 | Experience | `Experience.tsx` |
| 04 | Projects | `Projects.tsx` |
| 05 | Research | `Research.tsx` |
| 06 | Skills | `Skills.tsx` |
| | Contact | `Contact.tsx` |

## Projects

| # | Title | Repo |
|---|---|---|
| 01 | OptimusDB: AI SQL Query Optimizer | [`tanmay-devhub/OptimusDB`](https://github.com/tanmay-devhub/OptimusDB) |
| 02 | Distributed Rate Limiter Service | [GitHub profile](https://github.com/tanmay-devhub) |
| 03 | Local Multimodal Inference Platform | [GitHub profile](https://github.com/tanmay-devhub) |
| 04 | Distributed Training of Llama-3.2-3B with FSDP | [GitHub profile](https://github.com/tanmay-devhub) |
| 05 | Prometheus: Autonomous ML Pipeline Builder | [`tanmay-devhub/Prometheus-Autonomous-ML-pipeline-builder`](https://github.com/tanmay-devhub/Prometheus-Autonomous-ML-pipeline-builder) |
| 06 | Mini Browser Isolation System | [`tanmay-devhub/Mini-Browser-Isolation`](https://github.com/tanmay-devhub/Mini-Browser-Isolation) |
| 07 | GraphRAG Pipeline | [`tanmay-devhub/RAG`](https://github.com/tanmay-devhub/RAG) |
| 08 | VisionRAG: Multimodal RAG System | [`tanmay-devhub/VisionRAG`](https://github.com/tanmay-devhub/VisionRAG) |
| 09 | TrustID: Decentralized Identity Verification | [`tanmay-devhub/Trust-ID`](https://github.com/tanmay-devhub/Trust-ID) |

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Features

- Dark / light theme toggle, saved in localStorage
- Preloader intro (skippable with `?nointro`)
- Headings that rise word by word from behind a mask as they scroll into view. Several `<Reveal>`s in one sentence share one staggered wave (`from` prop), and lines only wrap at spaces.
- Hand-drawn pen-stroke underlines on key accent words, drawn once the words have landed
- Hero animations wait for the preloader to lift, so they are never played behind it
- Scroll-reveal animations on every section, with staggered card entrances
- Lenis smooth scrolling and a custom cursor
- Floating companion bot that roams the page as you scroll (section-aware speech bubble, click to scroll to the top)
- Command palette (⌘K / Ctrl+K) for keyboard navigation
- Active nav item that follows the section in view
- In-page resume viewer (blurred backdrop, Escape to close, download button)
- Contact form through EmailJS, with no backend required
- An animated SVG visual on each project card, themed through CSS variables
- Tech stack in six balanced cards (3 per row on desktop, 2 on tablets, 1 on phones)
- Respects `prefers-reduced-motion`
- Fully responsive, from desktop down to small phones

## Deployment

Vercel deploys automatically on every push to `main`. Add the three `NEXT_PUBLIC_EMAILJS_*` environment variables in the Vercel project settings.

## License

Released under the [MIT License](./LICENSE). Copyright (c) 2026 Tanmay Chaudhari. Feel free to fork the code and adapt the structure; the written content, resume, and personal branding remain the author's.
