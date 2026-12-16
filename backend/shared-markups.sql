-- MyBAS shared markups: anonymous read, secret capability for owner writes.
-- Apply once in a Supabase project. Never expose the service-role key.
begin;
create schema if not exists markup_private;
revoke all on schema markup_private from public, anon, authenticated;
create table if not exists markup_private.drawings (
 id text primary key check (id ~ '^[A-Za-z0-9-]{10,80}$'),
 owner_hash bytea not null,
 is_public boolean not null default false,
 title text not null default '',
 comment text not null default '',
 width integer not null default 1,
 height integer not null default 1,
 image text,
 thumb text,
 updated_at timestamptz not null default now()
);
alter table markup_private.drawings enable row level security;
revoke all on markup_private.drawings from public, anon, authenticated;
create index if not exists markup_public_order on markup_private.drawings (updated_at desc,id) where is_public;

create or replace function markup_private.publish(p_id text,p_token text,p_title text,p_comment text,p_width integer,p_height integer,p_image text,p_thumb text,p_activate boolean default false)
returns boolean language plpgsql security definer set search_path = '' as $$
declare h bytea; oldrow markup_private.drawings%rowtype;
begin
 if p_id is null or p_id !~ '^[A-Za-z0-9-]{10,80}$' or p_token is null or p_token !~ '^[0-9a-f]{64}$'
 or p_title is null or char_length(p_title) not between 1 and 100 or p_comment is null or char_length(p_comment)>2000
 or p_width is null or p_height is null or p_width not between 1 and 4096 or p_height not between 1 and 4096
 or p_width::bigint*p_height>12000000
 or p_image is null or char_length(p_image)>5500000 or p_image !~ '^data:image/(png|jpeg);base64,[A-Za-z0-9+/=]+$'
 or p_thumb is null or char_length(p_thumb)>200000 or p_thumb !~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$'
 then return false; end if;
 h:=pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8'));
 -- Serialize the small public board to enforce storage quota and avoid update/delete races.
 perform pg_catalog.pg_advisory_xact_lock(184601922);
 select * into oldrow from markup_private.drawings where id=p_id;
 if found then
   if oldrow.owner_hash<>h then return false; end if;
   if not oldrow.is_public and not coalesce(p_activate,false) then return false; end if;
 else
   if not coalesce(p_activate,false) then return false; end if;
   if (select count(*) from markup_private.drawings)>=1000 then return false; end if;
 end if;
 if (oldrow.id is null or not oldrow.is_public) and (select count(*) from markup_private.drawings where is_public)>=100 then return false; end if;
 if (select coalesce(sum(octet_length(image)::bigint+octet_length(thumb)::bigint),0) from markup_private.drawings where is_public and id<>p_id)+octet_length(p_image)+octet_length(p_thumb)>80000000 then return false; end if;
 insert into markup_private.drawings as d(id,owner_hash,is_public,title,comment,width,height,image,thumb,updated_at)
 values(p_id,h,true,p_title,p_comment,p_width,p_height,p_image,p_thumb,pg_catalog.now())
 on conflict(id) do update set is_public=true,title=excluded.title,comment=excluded.comment,width=excluded.width,height=excluded.height,image=excluded.image,thumb=excluded.thumb,updated_at=excluded.updated_at
 where d.owner_hash=excluded.owner_hash;
 return found;
end $$;

create or replace function markup_private.unpublish(p_id text,p_token text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare h bytea; oldrow markup_private.drawings%rowtype;
begin
 if p_id is null or p_id !~ '^[A-Za-z0-9-]{10,80}$' or p_token is null or p_token !~ '^[0-9a-f]{64}$' then return false; end if;
 h:=pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8'));
 perform pg_catalog.pg_advisory_xact_lock(184601922);
 select * into oldrow from markup_private.drawings where id=p_id;
 if not found then
   -- Keep a tombstone so a delayed autosave cannot accidentally republish.
   if (select count(*) from markup_private.drawings)>=1000 then return false; end if;
   insert into markup_private.drawings(id,owner_hash,is_public) values(p_id,h,false);
   return true;
 end if;
 if oldrow.owner_hash<>h then return false; end if;
 update markup_private.drawings set is_public=false,title='',comment='',image=null,thumb=null,updated_at=pg_catalog.now() where id=p_id;
 return true;
end $$;

create or replace function markup_private.list(p_offset integer default 0)
returns jsonb language sql stable security definer set search_path = '' as $$
 select coalesce(jsonb_agg(to_jsonb(x) order by x.updated_at desc,x.id),'[]'::jsonb)
 from (select id,title,comment,thumb,updated_at from markup_private.drawings where is_public
 order by updated_at desc,id limit 30 offset least(greatest(coalesce(p_offset,0),0),100)) x
$$;

create or replace function markup_private.read(p_id text)
returns jsonb language sql stable security definer set search_path = '' as $$
 select to_jsonb(x) from (select id,title,comment,width,height,image,updated_at from markup_private.drawings where is_public and id=p_id) x
$$;

-- Public invoker wrappers; privileged implementations live outside the exposed API schema.
create or replace function public.markup_publish(p_id text,p_token text,p_title text,p_comment text,p_width integer,p_height integer,p_image text,p_thumb text,p_activate boolean default false)
returns boolean language sql security invoker set search_path='' as $$
 select markup_private.publish(p_id,p_token,p_title,p_comment,p_width,p_height,p_image,p_thumb,p_activate)
$$;
create or replace function public.markup_unpublish(p_id text,p_token text)
returns boolean language sql security invoker set search_path='' as $$ select markup_private.unpublish(p_id,p_token) $$;
create or replace function public.markup_list(p_offset integer default 0)
returns jsonb language sql stable security invoker set search_path='' as $$ select markup_private.list(p_offset) $$;
create or replace function public.markup_read(p_id text)
returns jsonb language sql stable security invoker set search_path='' as $$ select markup_private.read(p_id) $$;
grant usage on schema markup_private to anon,authenticated;
revoke all on all functions in schema markup_private from public,anon,authenticated;
grant execute on function markup_private.publish(text,text,text,text,integer,integer,text,text,boolean),markup_private.unpublish(text,text),markup_private.list(integer),markup_private.read(text) to anon,authenticated;
revoke all on function public.markup_publish(text,text,text,text,integer,integer,text,text,boolean) from public,anon,authenticated;
revoke all on function public.markup_unpublish(text,text) from public,anon,authenticated;
revoke all on function public.markup_list(integer) from public,anon,authenticated;
revoke all on function public.markup_read(text) from public,anon,authenticated;
grant execute on function public.markup_publish(text,text,text,text,integer,integer,text,text,boolean) to anon,authenticated;
grant execute on function public.markup_unpublish(text,text) to anon,authenticated;
grant execute on function public.markup_list(integer) to anon,authenticated;
grant execute on function public.markup_read(text) to anon,authenticated;
commit;
