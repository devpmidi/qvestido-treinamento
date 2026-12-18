-- NÃO execute até criar seu usuário de e-mail/senha em Authentication > Users.
-- Copie o UUID (User UID) da administradora e substitua o exemplo.
-- Execute no SQL Editor do projeto; jamais no navegador/frontend.
insert into public.admins(user_id)
values ('00000000-0000-0000-0000-000000000000'::uuid)
on conflict do nothing;
-- Para remover a permissão: delete from public.admins where user_id = 'UUID_AQUI'::uuid;
