# Tanmay Chaudhari Portfolio

Personal portfolio built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

**Live:** [tanmaychaudhari.vercel.app](https://tanmaychaudhari.vercel.app)

## Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS + CSS custom properties (oklch colors)
- **Font**: Geist Sans / Geist Mono
- **Contact**: EmailJS (`@emailjs/browser` v4)
- **Deployment**: Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these from [emailjs.com](https://emailjs.com) → Email Services / Email Templates / Account.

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
d:\myportfolio\                    ← workspace root
├── .claude/                       ← Claude Code settings (AI)
├── .cursor/rules/                 ← Cursor rules (AI)
├── .gitignore
└── port/                          ← Next.js portfolio app
    ├── app/
    │   ├── layout.tsx             # Root layout + SEO metadata
    │   ├── page.tsx               # Page orchestrator (theme, scroll-reveal, modals)
    │   └── globals.css            # All styles oklch theming, dark/light, animations
    ├── components/
    │   ├── Hero.tsx               # Intro section with photo + CTAs
    │   ├── Ticker.tsx             # Marquee of role/focus tags
    │   ├── Stats.tsx              # Animated stat counters (IntersectionObserver)
    │   ├── About.tsx              # About + focus areas
    │   ├── Education.tsx          # MS & B.Tech cards
    │   ├── Projects.tsx           # 6 featured projects (linked to GitHub)
    │   ├── Experience.tsx         # Work experience timeline
    │   ├── Research.tsx           # Published research papers
    │   ├── Skills.tsx             # Tech stack grid
    │   ├── Contact.tsx            # Contact form (EmailJS)
    │   ├── FloatingCompanion.tsx   # Roaming bot mascot (scroll-driven)
    │   ├── ResumeModal.tsx        # In-page resume viewer modal
    │   ├── Nav.tsx                # Floating pill nav with scroll-spy
    │   ├── CommandPalette.tsx     # ⌘K / Ctrl+K navigation
    │   ├── Footer.tsx
    │   ├── Icons.tsx              # SVG icon library
    │   └── visuals/               # Animated SVG visuals per project card
    │       ├── OptimusDBVisual.tsx
    │       ├── PrometheusVisual.tsx
    │       ├── RAGVisual.tsx
    │       ├── VisionRAGVisual.tsx
    │       ├── BrowserIsolationVisual.tsx
    │       └── TrustIDVisual.tsx
    ├── public/
    │   ├── resume.pdf             # Resume served at /resume.pdf
    │   └── me.jpg                 # Profile photo
    ├── .env.local                 # EmailJS keys (not committed)
    └── .gitignore
```

## Sections

| # | Section | Component |
|---|---|---|
| 01 | About | `About.tsx` |
| 02 | Education | `Education.tsx` |
| 03 | Projects | `Projects.tsx` |
| 04 | Experience | `Experience.tsx` |
| 05 | Research | `Research.tsx` |
| 06 | Skills | `Skills.tsx` |
| 07 | Contact | `Contact.tsx` |

## Projects

| # | Title | Repo |
|---|---|---|
| 01 | OptimusDB AI SQL Query Optimizer | [`tanmay-devhub/OptimusDB`](https://github.com/tanmay-devhub/OptimusDB) |
| 02 | Prometheus Autonomous ML Pipeline Builder | [`tanmay-devhub/Prometheus-Autonomous-ML-pipeline-builder`](https://github.com/tanmay-devhub/Prometheus-Autonomous-ML-pipeline-builder) |
| 03 | GraphRAG Pipeline | [`tanmay-devhub/RAG`](https://github.com/tanmay-devhub/RAG) |
| 04 | VisionRAG Multimodal RAG System | [`tanmay-devhub/VisionRAG`](https://github.com/tanmay-devhub/VisionRAG) |
| 05 | Mini Browser Isolation System | [`tanmay-devhub/Mini-Browser-Isolation`](https://github.com/tanmay-devhub/Mini-Browser-Isolation) |
| 06 | TrustID Decentralized Identity Verification | [`tanmay-devhub/Trust-ID`](https://github.com/tanmay-devhub/Trust-ID) |

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Features

- Dark / light theme toggle with localStorage persistence
- Scroll-reveal animations on every section (IntersectionObserver + staggered card entrance)
- Floating companion bot that roams the page as you scroll (section-aware speech bubble, blinking eyes, click to scroll top)
- Command palette (⌘K / Ctrl+K) for keyboard navigation
- Scroll-spy active nav with IntersectionObserver
- In-page resume viewer modal (blur backdrop, Escape to close, download button)
- Contact form via EmailJS no backend required
- Animated SVG visuals per project card (Prometheus pipeline, graph/vision RAG, browser pods, etc.)
- oklch color system with dark (default) and light themes
- Fully responsive (breakpoints at 480px, 720px, 820px, 860px)

## Deployment

Push to `main` Vercel auto-deploys on every commit. Add the three `NEXT_PUBLIC_EMAILJS_*` environment variables in Vercel project settings.

## License

Released under the [MIT License](./LICENSE). Copyright (c) 2026 Tanmay Chaudhari. Feel free to fork the code and adapt the structure — the written content, resume, and personal branding remain the author's.
