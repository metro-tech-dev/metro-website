# Metro Finance Limited ? Frontend Application

React 19 and TypeScript application for Metro Finance Limited, built with Vite, Tailwind CSS, React Router, and Supabase.

## Architecture and stack

- React 19 with strict TypeScript
- Vite 6 and React Router 7
- Tailwind CSS 3; shared theme values live in `tailwind.config.ts`
- Lucide icons, imported through `src/components/ui/icons.ts`
- Supabase data access in `src/data` and client setup in `src/lib`
- ESLint and Prettier for code quality

## Project structure

```text
src/
??? components/
?   ??? admin/       # Admin route guards
?   ??? layout/      # Navbar, footer, page shell, containers, and section layout
?   ??? sections/    # Homepage sections
?   ??? ui/          # Shared UI primitives and icon exports
??? config/          # Public environment and navigation configuration
??? context/         # Shared scheduling dialog state
??? data/            # Typed content and external data operations
??? hooks/           # Reusable stateful browser and data behavior
??? lib/             # Shared helpers, auth, formatting, and Supabase client
??? pages/           # Route-level views
??? styles/          # Global CSS and Tailwind layers
??? types/           # Shared application types
```

## Shared components

Import shared primitives from `src/components/ui` (or its existing barrel) instead of creating another implementation of the same pattern.

- `Button`: actions and navigation controls; choose a supported variant and size.
- `Input`, `Textarea`, and `Dropdown`: form fields, including select-style options.
- `FormField`: label, hint, error, and field composition.
- `Card` and `IconBox`: repeated content surfaces and icon treatments.
- `Badge`: compact status and category labels.
- `Modal`: overlays and dialogs; it manages body scroll locking.
- `Accordion`: expandable content.
- `LoadingSpinner`: pending states.
- `Container`, `Section`, and `SectionHeader` from `src/components/layout`: shared page width, section spacing, and section heading structure.
- `src/components/ui/icons.ts`: the shared icon entry point and brand SVG components.

## Admin portal setup

The admin portal and contact inbox use Supabase. To enable them:

1. Create a Supabase project and copy its project URL and publishable (anon) key.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in a local `.env.local` file using `.env.example` as a template. Never put a service-role key in the frontend.
3. Apply the two core SQL migrations, in order, using the Supabase SQL Editor or CLI:
   - `supabase/migrations/20261214010000_admin_portal.sql`
   - `supabase/migrations/20261215010000_admin_portal_storage_and_inbox.sql`
4. To manage team profiles from the admin workspace, also apply `supabase/migrations/20261216010000_team_management.sql`.
5. Invite or create the administrator in Supabase Auth, then insert that Auth user's UUID into `public.admin_users`:

   ```sql
   insert into public.admin_users (user_id)
   values ('AUTH_USER_UUID');
   ```

6. Start the app and visit `/admin/login`. The dashboard at `/admin` includes article management, team profiles, and contact-form responses.

The first migration creates articles, contact submissions, and admin membership tables with row-level security. Article covers use the public-read, admin-write `article-covers` storage bucket created by the second migration. Published articles are public; article management and contact responses require an administrator. Applying the migrations is required; environment variables alone do not create the tables or policies.

The team migration creates and seeds `public.team_members` with current website profiles. The contact form uses `country-state-city` for Nigerian state and Federal Capital Territory options, with a local fallback.

## Commands

```bash
npm ci                 # Install the locked dependencies
npm run dev            # Start the Vite development server
npm run typecheck      # Run strict TypeScript checks
npm run lint           # Run ESLint
npm run format         # Format TypeScript, TSX, CSS, and index.html
npm run format:check   # Check Prettier formatting
npm run build          # Typecheck and create the production bundle
npm run preview        # Preview the production bundle locally
```

## Contributing and code standards

- Create a branch for each change and submit a pull request; do not commit directly to `main` or `develop`.
- Keep one shared component for each UI pattern and extend it with props or variants instead of making near-duplicates.
- Add a short purpose header comment to each source and configuration file.
- Keep components focused, share cross-feature types in `src/types`, and keep external calls in `src/data` or `src/lib`.
- Run typecheck, lint, format check, and build before opening a pull request. Keep visual and interaction behavior unchanged unless the pull request calls out the change.
