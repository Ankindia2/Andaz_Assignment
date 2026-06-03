# Next-Gen Learning Dashboard

A futuristic, dark-mode-only student dashboard built for a frontend internship assignment. It uses the Next.js App Router, TypeScript, Tailwind CSS, Supabase, Framer Motion, and Lucide React to create a premium Bento Grid learning interface.

## Tech Stack

- Next.js App Router with TypeScript
- Tailwind CSS for styling
- Supabase for course data
- Framer Motion for page, card, sidebar, and progress animations
- Lucide React for dashboard icons

## Supabase Table Schema

The app reads dynamic course cards from a Supabase table named `courses`.

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null,
  icon_name text not null,
  created_at timestamp default now()
);

insert into courses (title, progress, icon_name)
values
('Advanced React Patterns', 75, 'Code2'),
('Database Design', 60, 'Database'),
('AI Fundamentals', 85, 'Brain'),
('UI Animation Mastery', 45, 'Sparkles');
```

## Environment Variables

Create a local `.env.local` file from `.env.example` and add your Supabase values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Do not commit `.env.local`. It is ignored by Git.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js, usually `http://localhost:3000`.

## Server Components and Supabase

`app/page.tsx` is a Server Component. It calls `getCourses()` from `lib/courses.ts`, which creates a server-side Supabase client with `@supabase/supabase-js`, reads the `courses` table, clamps invalid progress values, and returns a graceful error payload if fetching fails.

The dashboard receives the fetched data as serialized props, so course cards are never hardcoded in the UI.

## Client Components and Motion

Framer Motion runs in client components:

- `MotionContainer` handles staggered tile entrance animation.
- `Sidebar` uses `layoutId` for the active navigation highlight.
- `CourseCard` and other tiles use spring hover motion.
- `AnimatedProgressBar` animates progress with `scaleX`.
- `SkeletonCard` provides subtle loading pulse states.

## Avoiding Layout Shifts

Animations are limited to `opacity` and `transform` wherever possible. Bento cards use stable minimum heights and grid tracks. Progress bars animate with `transform: scaleX()` instead of changing width, so they do not affect layout.

## Responsive Design

- Desktop above `1024px`: full sidebar and multi-column Bento Grid.
- Tablet from `768px` to `1024px`: icon-only sidebar and two-column grid.
- Mobile below `768px`: single-column layout with a compact bottom navigation bar.

## Project Structure

```text
app/
  error.tsx
  globals.css
  layout.tsx
  loading.tsx
  page.tsx
components/dashboard/
  ActivityTile.tsx
  AnimatedProgressBar.tsx
  BentoGrid.tsx
  CourseCard.tsx
  Dashboard.tsx
  DashboardSkeleton.tsx
  ErrorState.tsx
  HeroTile.tsx
  MotionContainer.tsx
  Sidebar.tsx
  SkeletonCard.tsx
lib/
  courses.ts
types/
  course.ts
```
