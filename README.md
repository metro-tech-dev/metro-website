# Metro Finance Limited — Frontend Application

React + TypeScript web application for **Metro Finance Limited**, styled with Tailwind CSS and a responsive component architecture.

## Architecture & Tech Stack

- **Framework**: React 19 + TypeScript (strict mode)
- **Bundler**: Vite 6 with vendor chunk splitting
- **Routing**: React Router v7 (`/`, `/insights`, `/insights/:slug`)
- **Styling**: Tailwind CSS 3 with design tokens in `tailwind.config.ts` and global directives in `src/styles/global.css`
- **Icons**: Phosphor React + custom brand vector components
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

## Admin portal setup

The admin portal and contact inbox use Supabase. To enable them:

1. Create a Supabase project and copy its project URL and publishable (anon) key.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in a local `.env.local` file using `.env.example` as a template. Never put a service-role key in the frontend.
3. Apply the two core SQL migrations, in order, to the project using the Supabase SQL Editor (or the Supabase CLI):
   - `supabase/migrations/20261214010000_admin_portal.sql`
   - `supabase/migrations/20261215010000_admin_portal_storage_and_inbox.sql`
4. To manage team profiles from the admin workspace, also apply `supabase/migrations/20261216010000_team_management.sql`.
5. Invite or create the administrator in Supabase Auth, then insert that Auth user's UUID into `public.admin_users` using the Supabase SQL editor:

   ```sql
   insert into public.admin_users (user_id)
   values ('AUTH_USER_UUID');
   ```

6. Start the app and visit `/admin/login`. The dashboard at `/admin` includes blog article management, team profiles, and contact-form responses.

The first migration creates the articles, contact submissions, and admin membership tables with row-level security. Contact form responses are stored in the `contact_submissions` table; article cover files are uploaded to the public-read, admin-write `article-covers` Storage bucket created by the second migration. Published articles are public, while article management and contact response access require an administrator account. You must apply the migrations to your Supabase project; adding environment variables alone does not create these tables or policies.

The team migration creates and seeds `public.team_members` with the current website profiles; public visitors can read profiles and admins can add, edit, reorder, and delete them. The contact form uses the `country-state-city` package for a complete Nigeria state and Federal Capital Territory list, with a local fallback, so it does not depend on an external API request.

## Available Scripts

```bash
npm run dev           # Start Vite dev server
npm run build         # Typecheck + production bundle
npm run preview       # Preview production build locally
npm run typecheck     # Run TypeScript strict typecheck
npm run lint          # Run ESLint across codebase
npm run format        # Format code with Prettier
```
