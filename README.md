# Eugine Onyango — Portfolio

> An artistic editorial-style portfolio for **Eugine Onyango Odhiambo** — AI engineer, full-stack developer, IT specialist, and data analyst based in Nairobi, Kenya.

Built with Next.js 16, TypeScript, Tailwind CSS 4, and Framer Motion. Features a generative particle web canvas, custom cursor, scroll progress, mouse-reactive card backgrounds, and a warm earthy palette (cream / espresso / terracotta / forest / ember).

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + custom CSS utilities |
| UI Library | shadcn/ui (New York) + Lucide icons |
| Animation | Framer Motion 12 |
| Fonts | Playfair Display (serif), Inter (sans), JetBrains Mono (mono) |
| Form Backend | Formspree |
| Package Manager | Bun (or npm / pnpm / yarn — all work) |

---

## Quick Start

### Prerequisites

- **Node.js 18.17+** (or Bun 1.0+)
- **Git**

### 1. Clone

```bash
git clone https://github.com/YM1587/portfolio.git
cd portfolio
```

### 2. Install dependencies

Using Bun (recommended — fastest):

```bash
bun install
```

Or with npm:

```bash
npm install
```

### 3. Run the dev server

```bash
bun run dev
# or: npm run dev
```

Open **http://localhost:3000** in your browser.

### 4. Build for production

```bash
bun run build
bun run start
```

---

## Project Structure

```
.
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, SEO metadata
│   │   ├── page.tsx            # Main page — assembles all sections
│   │   └── globals.css         # Color palette + custom utilities
│   ├── components/
│   │   ├── portfolio/          # ← All portfolio-specific components
│   │   │   ├── data.ts         #   Centralized content (projects, experience, etc.)
│   │   │   ├── hero-canvas.tsx #   Generative particle web for hero
│   │   │   ├── hero.tsx        #   Hero section
│   │   │   ├── nav.tsx         #   Floating nav + mobile menu
│   │   │   ├── manifesto.tsx   #   About section + stats
│   │   │   ├── capabilities.tsx#   4 discipline cards
│   │   │   ├── work.tsx        #   Selected work with filters
│   │   │   ├── experience.tsx  #   Work history timeline
│   │   │   ├── skills.tsx      #   Scrolling tech marquee
│   │   │   ├── education.tsx   #   Education & certifications
│   │   │   ├── contact.tsx     #   Contact form (Formspree)
│   │   │   ├── footer.tsx      #   Footer
│   │   │   ├── cursor.tsx      #   Custom cursor (dot + ring)
│   │   │   ├── scroll-progress.tsx  # Top scroll bar
│   │   │   └── card-particles.tsx   # Reusable particle bg for cards
│   │   └── ui/                 # shadcn/ui primitives
│   ├── hooks/                  # React hooks
│   └── lib/                    # Utils + Prisma client
├── public/                     # Static assets
├── prisma/                     # Database schema (if needed)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

---

## Customization Guide

### Updating Content

All text content lives in **`src/components/portfolio/data.ts`**. Edit:

- `profile` — name, bio, domains, location
- `stats` — the 4 numbers in the About section
- `capabilities` — the 4 discipline cards
- `projects` — the Selected Work list (filter, add, remove)
- `experiences` — work history timeline
- `education` — education & certifications
- `marqueeTech` — tech terms in the scrolling marquee
- `socials` — GitHub, LinkedIn, X, Instagram links
- `contact` — email, phone, Formspree endpoint

### Changing Colors

The palette is defined in **`src/app/globals.css`** under `@theme inline`:

```css
--color-canvas: #f0e6d6;       /* Cream background */
--color-espresso: #2b2018;     /* Dark text/borders */
--color-terracotta: #d26945;   /* Warm accent */
--color-ember: #e85d2f;        /* Bright orange accent */
--color-forest: #1f4d3a;       /* Dark green accent */
--color-sage: #7a8b6a;         /* Muted green */
```

Change these values and the entire site re-themes.

### Changing Fonts

In **`src/app/layout.tsx`**, swap the Google Fonts imports:

```tsx
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
```

### Contact Form

The form posts to Formspree. To use your own endpoint, change `formspreeEndpoint` in `data.ts`:

```ts
export const contact = {
  formspreeEndpoint: "https://formspree.io/f/YOUR_ENDPOINT_ID",
  // ...
};
```

Get a free endpoint at [formspree.io](https://formspree.io).

---

## Deployment

### Deploy to Vercel (recommended — free, 2-minute setup)

1. Push this repo to your GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** → import your portfolio repo
4. Vercel auto-detects Next.js — just click **"Deploy"**
5. Your site goes live at `your-portfolio.vercel.app` (you can add a custom domain later)

### Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project"
3. Build command: `npm run build` · Publish directory: `.next` (Netlify auto-detects Next.js)
4. Deploy

### Deploy to Render

1. Push to GitHub
2. Go to [render.com](https://render.com) → "New" → "Web Service"
3. Build command: `npm install && npm run build`
4. Start command: `npm run start`

---

## Available Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start dev server (http://localhost:3000) |
| `bun run build` | Production build |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run db:push` | Push Prisma schema to DB (if using Prisma) |
| `bun run db:generate` | Generate Prisma client |

---

## Browser Support

- Chrome / Edge 90+
- Firefox 88+
- Safari 14+

The particle canvas and custom cursor are disabled on touch devices automatically.

---

## License

MIT — feel free to fork and adapt for your own portfolio. A credit link back is appreciated but not required.

---

## Credits

- **Design & Code**: Eugine Onyango Odhiambo
- **Fonts**: Playfair Display, Inter, JetBrains Mono (Google Fonts)
- **UI Primitives**: shadcn/ui
- **Icons**: Lucide
