# SkillSprint Quest

Gamified learning dashboard and RPG progression prototype built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Features

- **Quest Library:** Searchable and filterable course catalog by category, difficulty level, and price tier (`Free` / `Paid`).
- **Active Missions & Skill Trees:** Track mission progress, XP/ClC reward previews, and sequential skill node unlocks.
- **Traits, Badges & Leaderboards:** Player profile summary, trait cards, rarity badges, and XP/reputation/level leaderboards.
- **Optional Supabase Integration:** Reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` when configured; runs cleanly offline with local sample data when omitted.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5 (SWC), React Router
- **Styling & UI:** Tailwind CSS, Radix UI primitives, Lucide icons, Recharts
- **Data / State:** TanStack Query, optional `@supabase/supabase-js`

## Getting Started

Requires Node.js 22+ (or Node.js 20+ for dev/build).

```bash
git clone https://github.com/xedotech/skillsprint-quest.git
cd skillsprint-quest
npm install
```

### Optional Environment Configuration

Copy `.env.example` to `.env` if connecting a Supabase project:

```bash
cp .env.example .env
```

| Variable | Description | Required |
|---|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL | No (falls back to local data) |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable/anon key | No (falls back to local data) |

### Scripts

```bash
npm run dev        # Start local dev server (http://localhost:8080)
npm run typecheck  # Run TypeScript type checking
npm run lint       # Run ESLint
npm test           # Run Node unit tests
npm run build      # Production build to dist/
npm run preview    # Preview production build
```

## Project Structure

```text
src/
  assets/               Course artwork
  components/           UI primitives, course cards, game views, navigation
  data/                 Sample courses, missions, traits, and player profile data
  hooks/                Custom React hooks
  integrations/         Optional Supabase client & generated database types
  lib/                  Shared utilities, course filters, and unit tests
  pages/                Route views (Index, NotFound)
supabase/
  config.toml           Placeholder Supabase CLI project configuration
```

## License

MIT — see [LICENSE](LICENSE).
