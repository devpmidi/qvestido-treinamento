-- Execute uma vez em um projeto dedicado à Academy.
BEGIN;
create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
create function public.is_admin() returns boolean language sql stable security definer
set search_path = '' as $$ select exists(select 1 from public.admins where user_id = auth.uid()) $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create table public.modules (
 id uuid primary key default gen_random_uuid(), code text unique not null, title text not null,
 description text not null default '', icon text not null default 'book-open',
 position integer not null default 0, published boolean not null default false
);
create table public.contents (
 id uuid primary key default gen_random_uuid(), code text unique not null,
 module_id uuid not null references public.modules on delete restrict,
 kind text not null check(kind in ('lesson','process','document','message','checklist','quiz')),
 title text not null, published boolean not null default false, position integer not null default 0,
 data jsonb not null default '{}' check(jsonb_typeof(data)='object'),
 parent_id uuid references public.contents on delete set null,
 updated_at timestamptz not null default now()
);
create index contents_module on public.contents(module_id);
create table public.progress (
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 content_id uuid not null references public.contents on delete cascade,
 percent integer not null default 0 check(percent between 0 and 100),
 completed boolean not null default false,
 updated_at timestamptz not null default now(),
 primary key(user_id,content_id)
);
create table public.events (
 id bigint generated always as identity primary key,
 user_id uuid not null default auth.uid() references auth.users on delete cascade,
 content_id uuid references public.contents on delete set null,
 event text not null check(event in ('visit','open','play','complete','document','copy','quiz')),
 score integer check(score between 0 and 100),
 created_at timestamptz not null default now()
);
create index events_created on public.events(created_at);
create table public.audit (
 id bigint generated always as identity primary key, actor uuid, action text not null,
 entity text not null, entity_id uuid, title text, created_at timestamptz not null default now()
);
create function public.published_content(cid uuid) returns boolean language sql stable security definer
set search_path = '' as $$ select exists(select 1 from public.contents c join public.modules m on m.id=c.module_id where c.id=cid and c.published and m.published) $$;
revoke all on function public.published_content(uuid) from public;
grant execute on function public.published_content(uuid) to authenticated,anon;
create function public.touch() returns trigger language plpgsql set search_path='' as $$ begin new.updated_at=now(); return new; end $$;
create trigger touch_content before update on public.contents for each row execute function public.touch();
create trigger touch_progress before update on public.progress for each row execute function public.touch();
create function public.log_change() returns trigger language plpgsql security definer set search_path='' as $$
declare r record;
begin
 if TG_OP='DELETE' then r=old; else r=new; end if;
 insert into public.audit(actor,action,entity,entity_id,title) values(auth.uid(),TG_OP,TG_TABLE_NAME,r.id,r.title);
 if TG_OP='DELETE' then return old; else return new; end if;
end $$;
create trigger audit_modules after insert or update or delete on public.modules for each row execute function public.log_change();
create trigger audit_contents after insert or update or delete on public.contents for each row execute function public.log_change();

alter table public.modules enable row level security;
alter table public.contents enable row level security;
alter table public.progress enable row level security;
alter table public.events enable row level security;
alter table public.audit enable row level security;
revoke all on public.modules,public.contents,public.progress,public.events,public.audit from anon,authenticated;
grant select on public.modules,public.contents to anon,authenticated;
grant insert,update,delete on public.modules,public.contents to authenticated;
grant select,insert,update on public.progress to authenticated;
grant select on public.events to authenticated;
grant insert(event,content_id,score) on public.events to authenticated;
grant usage,select on sequence public.events_id_seq to authenticated;
grant select on public.audit to authenticated;
create policy modules_read on public.modules for select to anon,authenticated using(published or public.is_admin());
create policy modules_admin on public.modules for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy contents_read on public.contents for select to anon,authenticated using(public.published_content(id) or public.is_admin());
create policy contents_admin on public.contents for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy progress_read on public.progress for select to authenticated using(user_id=auth.uid() or public.is_admin());
create policy progress_insert on public.progress for insert to authenticated with check(user_id=auth.uid() and public.published_content(content_id));
create policy progress_update on public.progress for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid() and public.published_content(content_id));
create policy events_read on public.events for select to authenticated using(public.is_admin());
create policy events_insert on public.events for insert to authenticated with check(user_id=auth.uid() and (content_id is null or public.published_content(content_id)));
create policy audit_read on public.audit for select to authenticated using(public.is_admin());

insert into storage.buckets(id,name,public) values('academy','academy',false) on conflict(id) do nothing;
-- Arquivo de rascunho não pode ser lido pelo visitante.
create policy academy_file_read on storage.objects for select to anon,authenticated using(
 bucket_id='academy' and (public.is_admin() or exists(
 select 1 from public.contents c where c.data->>'file_path'=storage.objects.name and public.published_content(c.id)
 )));
create policy academy_file_insert on storage.objects for insert to authenticated with check(bucket_id='academy' and public.is_admin());
create policy academy_file_update on storage.objects for update to authenticated using(bucket_id='academy' and public.is_admin()) with check(bucket_id='academy' and public.is_admin());
create policy academy_file_delete on storage.objects for delete to authenticated using(bucket_id='academy' and public.is_admin());
COMMIT;
