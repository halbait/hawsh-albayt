-- حوش البيت — جدول الحفظ الدائم في Supabase
-- الصق هذا كاملاً في Supabase ← SQL Editor ← Run (مرة واحدة فقط)
create table if not exists public.hawsh_state (
  id text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

-- الخادم يصل بمفتاح service_role فقط (يتجاوز RLS)، ولا وصول عاماً للجدول
alter table public.hawsh_state enable row level security;

revoke all on table public.hawsh_state from anon, authenticated;
grant all on table public.hawsh_state to service_role;
