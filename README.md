# Metro Finance Limited — Frontend Application

React + TypeScript web application for **Metro Finance Limited**, styled with Tailwind CSS and a responsive component architecture.

## Architecture & Tech Stack

- **Framework**: React 19 + TypeScript (strict mode)
- **Bundler**: Vite 6 with vendor chunk splitting
- **Routing**: React Router v7 (`/`, `/insights`, `/insights/:slug`)
- **Styling**: Tailwind CSS 3 with design tokens in `tailwind.config.ts` and global directives in `src/styles/global.css`
- **Icons**: Lucide React + custom brand vector components
- **Quality**: ESLint (flat config), Prettier, strict TypeScript checks

## Project Structure

```text
src/
├── components/
│   ├── brand/        # Brand wordmarks and monochrome partner marks
│   ├── forms/        # Validated inquiry and consultation forms
│   ├── layout/       # Navbar, MobileNav, Footer, Container, Section, SectionHeader, PageLayout
│   ├── sections/     # Landing page domain sections (Hero, Services, Sectors, Impact, Team, Insights, Contact)
│   └── ui/           # Reusable primitives (Button, Card, IconBox, Input, Select, Textarea, Modal, Accordion, Badge)
├── config/           # Environment config and navigation links
├── context/          # Schedule consultation modal context
├── data/             # Typed domain data
├── hooks/            # Reusable scroll, scroll-lock, and reveal hooks
├── pages/            # Route views (HomePage, InsightsPage, InsightDetailPage, NotFoundPage)
├── styles/           # Tailwind directives and minimal global styles
└── types/            # Shared TypeScript interfaces
```

## Available Scripts

```bash
npm run dev           # Start Vite dev server
npm run build         # Typecheck + production bundle
npm run preview       # Preview production build locally
npm run typecheck     # Run TypeScript strict typecheck
npm run lint          # Run ESLint across codebase
npm run format        # Format code with Prettier
```
