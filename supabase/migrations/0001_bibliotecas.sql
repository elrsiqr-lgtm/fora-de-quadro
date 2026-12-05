-- Fora de Quadro · biblioteca pessoal sincronizada por conta.
-- Rode uma vez no SQL Editor do Supabase (ou com `supabase db push`).

create table if not exists public.bibliotecas (
  user_id uuid primary key references auth.users (id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,
  atualizado_em timestamptz not null default now()
);

comment on table public.bibliotecas is 'Biblioteca pessoal (trilhas, progresso, filmes, favoritos) de cada conta. Mesmo formato do localStorage fdq.biblioteca.v1.';

-- Cada pessoa só enxerga e altera a própria linha. A chave publicável fica
-- exposta no site estático, então é esta política que protege os dados.
alter table public.bibliotecas enable row level security;

drop policy if exists "ler a própria biblioteca" on public.bibliotecas;
create policy "ler a própria biblioteca" on public.bibliotecas
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "criar a própria biblioteca" on public.bibliotecas;
create policy "criar a própria biblioteca" on public.bibliotecas
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "alterar a própria biblioteca" on public.bibliotecas;
create policy "alterar a própria biblioteca" on public.bibliotecas
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "apagar a própria biblioteca" on public.bibliotecas;
create policy "apagar a própria biblioteca" on public.bibliotecas
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Limite de tamanho para evitar abuso (a biblioteca real tem poucos KB).
alter table public.bibliotecas drop constraint if exists dados_tamanho;
alter table public.bibliotecas add constraint dados_tamanho check (pg_column_size(dados) < 200000);
