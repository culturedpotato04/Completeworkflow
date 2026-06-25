create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  branch text not null,
  year integer not null,
  subjects text[] not null default '{}',
  phone text not null,
  google_email text not null,
  created_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  title text not null,
  subject text not null,
  description text,
  deadline timestamptz not null,
  reminder_time timestamptz,
  add_to_calendar boolean not null default true,
  n8n_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists notices (
  id uuid primary key default gen_random_uuid(),
  event_title text not null,
  notice_text text not null,
  ai_summary text[] not null default '{}',
  event_date timestamptz,
  phone_list text[] not null default '{}',
  n8n_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists module_runs (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete set null,
  module_key text not null,
  payload jsonb not null default '{}',
  n8n_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists tasks_student_deadline_idx
  on tasks(student_id, deadline);

create index if not exists module_runs_module_idx
  on module_runs(module_key, created_at desc);
