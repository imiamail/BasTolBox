-- Names are self-declared display labels, not authenticated identities.
alter table markup_private.drawings add column if not exists author text not null default '';
create table if not exists markup_private.comments(
 seq bigint generated always as identity primary key,
 drawing_id text not null references markup_private.drawings(id) on delete cascade,
 request_id text not null unique check(request_id ~ '^[A-Za-z0-9-]{10,80}$'),
 author text not null check(char_length(author) between 1 and 60),
 body text not null check(char_length(body) between 1 and 1000),
 created_at timestamptz not null default now()
);
alter table markup_private.comments enable row level security;
revoke all on markup_private.comments from public,anon,authenticated;
create index if not exists markup_comments_drawing on markup_private.comments(drawing_id,seq);
create or replace function markup_private.publish_named(p_id text,p_token text,p_title text,p_comment text,p_width integer,p_height integer,p_image text,p_thumb text,p_activate boolean,p_author text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if p_author is null or char_length(btrim(p_author)) not between 1 and 60 then return false; end if;
 if not markup_private.publish(p_id,p_token,p_title,p_comment,p_width,p_height,p_image,p_thumb,p_activate) then return false; end if;
 update markup_private.drawings set author=btrim(p_author) where id=p_id;
 return true;
end $$;
create or replace function markup_private.list(p_offset integer default 0)
returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(to_jsonb(x) order by x.updated_at desc,x.id),'[]'::jsonb)
 from (select d.id,d.title,d.comment,d.thumb,d.updated_at,d.author,
 (select count(*) from markup_private.comments c where c.drawing_id=d.id) as comment_count
 from markup_private.drawings d where d.is_public order by d.updated_at desc,d.id limit 30 offset least(greatest(coalesce(p_offset,0),0),100)) x
$$;
create or replace function markup_private.read(p_id text)
returns jsonb language sql stable security definer set search_path='' as $$
 select to_jsonb(x) from (select id,title,comment,width,height,image,updated_at,author from markup_private.drawings where is_public and id=p_id) x
$$;
create or replace function markup_private.discuss(p_id text)
returns jsonb language sql stable security definer set search_path='' as $$
 select case when exists(select 1 from markup_private.drawings where id=p_id and is_public) then
 coalesce((select jsonb_agg(to_jsonb(c) order by c.seq) from
 (select seq,author,body,created_at from markup_private.comments where drawing_id=p_id order by seq limit 100)c),'[]'::jsonb)
 else null end
$$;
create or replace function markup_private.comment_add(p_id text,p_request text,p_author text,p_body text)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if p_request is null or p_request !~ '^[A-Za-z0-9-]{10,80}$' or p_author is null or char_length(btrim(p_author)) not between 1 and 60 or p_body is null or char_length(btrim(p_body)) not between 1 and 1000 then return false; end if;
 perform pg_catalog.pg_advisory_xact_lock(184601922);
 if not exists(select 1 from markup_private.drawings where id=p_id and is_public) then return false; end if;
 if exists(select 1 from markup_private.comments where request_id=p_request) then
 return exists(select 1 from markup_private.comments where request_id=p_request and drawing_id=p_id and author=btrim(p_author) and body=btrim(p_body));
 end if;
 if (select count(*) from markup_private.comments where drawing_id=p_id)>=100 or (select count(*) from markup_private.comments)>=5000 then return false; end if;
 if (select count(*) from markup_private.comments where drawing_id=p_id and created_at>now()-interval '1 minute')>=12 then return false; end if;
 insert into markup_private.comments(drawing_id,request_id,author,body) values(p_id,p_request,btrim(p_author),btrim(p_body));return true;
end $$;
create or replace function markup_private.comment_remove(p_id text,p_token text,p_seq bigint)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then return false; end if;
 perform pg_catalog.pg_advisory_xact_lock(184601922);
 if not exists(select 1 from markup_private.drawings where id=p_id and owner_hash=pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8'))) then return false; end if;
 delete from markup_private.comments where drawing_id=p_id and seq=p_seq;return found;
end $$;
create or replace function markup_private.activity(p_ids text[])
returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(to_jsonb(x)),'[]'::jsonb) from
 (select d.id,count(c.seq) as comment_count,coalesce(max(c.seq),0) as last_seq from markup_private.drawings d left join markup_private.comments c on c.drawing_id=d.id
 where d.is_public and d.id=any(p_ids[1:100]) group by d.id)x
$$;
create or replace function public.markup_publish_named(p_id text,p_token text,p_title text,p_comment text,p_width integer,p_height integer,p_image text,p_thumb text,p_activate boolean,p_author text)
returns boolean language sql security invoker set search_path='' as $$ select markup_private.publish_named(p_id,p_token,p_title,p_comment,p_width,p_height,p_image,p_thumb,p_activate,p_author) $$;
create or replace function public.markup_discuss(p_id text) returns jsonb language sql stable security invoker set search_path='' as $$ select markup_private.discuss(p_id) $$;
create or replace function public.markup_comment_add(p_id text,p_request text,p_author text,p_body text) returns boolean language sql security invoker set search_path='' as $$ select markup_private.comment_add(p_id,p_request,p_author,p_body) $$;
create or replace function public.markup_comment_remove(p_id text,p_token text,p_seq bigint) returns boolean language sql security invoker set search_path='' as $$ select markup_private.comment_remove(p_id,p_token,p_seq) $$;
create or replace function public.markup_activity(p_ids text[]) returns jsonb language sql stable security invoker set search_path='' as $$ select markup_private.activity(p_ids) $$;
revoke all on function markup_private.publish_named(text,text,text,text,integer,integer,text,text,boolean,text),markup_private.discuss(text),markup_private.comment_add(text,text,text,text),markup_private.comment_remove(text,text,bigint),markup_private.activity(text[]) from public,anon,authenticated;
grant execute on function markup_private.publish_named(text,text,text,text,integer,integer,text,text,boolean,text),markup_private.discuss(text),markup_private.comment_add(text,text,text,text),markup_private.comment_remove(text,text,bigint),markup_private.activity(text[]) to anon,authenticated;
revoke all on function public.markup_publish_named(text,text,text,text,integer,integer,text,text,boolean,text),public.markup_discuss(text),public.markup_comment_add(text,text,text,text),public.markup_comment_remove(text,text,bigint),public.markup_activity(text[]) from public,anon,authenticated;
grant execute on function public.markup_publish_named(text,text,text,text,integer,integer,text,text,boolean,text),public.markup_discuss(text),public.markup_comment_add(text,text,text,text),public.markup_comment_remove(text,text,bigint),public.markup_activity(text[]) to anon,authenticated;
