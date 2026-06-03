create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp default now()
);

alter table public.courses enable row level security;

drop policy if exists "Courses are publicly readable" on public.courses;

create policy "Courses are publicly readable"
on public.courses
for select
to anon, authenticated
using (true);

insert into courses (title, progress, icon_name)
select title, progress, icon_name
from (
  values
  ('Advanced React Patterns', 75, 'Code2'),
  ('Database Design', 60, 'Database'),
  ('AI Fundamentals', 85, 'Brain'),
  ('UI Animation Mastery', 45, 'Sparkles')
) as seed(title, progress, icon_name)
where not exists (
  select 1
  from courses
  where courses.title = seed.title
);
