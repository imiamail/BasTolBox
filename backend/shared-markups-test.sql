-- Run in a disposable Postgres database after shared-markups.sql, never production.
begin;
set local role anon;
do $$
declare id text:='test-markup-12345'; a text:=repeat('a',64); b text:=repeat('b',64);
img text:='data:image/png;base64,AA=='; thumb text:='data:image/jpeg;base64,AA=='; row jsonb;
begin
 if public.markup_publish(id,a,'first','private until published',10,10,img,thumb,false) then raise exception 'autosave created a public record'; end if;
 if public.markup_read(id) is not null then raise exception 'unexpected public record'; end if;
 if not public.markup_publish(id,a,'First','Room 204',10,10,img,thumb,true) then raise exception 'publish failed'; end if;
 row:=public.markup_read(id);
 if row->>'comment' is distinct from 'Room 204' or row ? 'owner_hash' or row ? 'owner_token' then raise exception 'read fields'; end if;
 if jsonb_array_length(public.markup_list(0))<>1 then raise exception 'list size'; end if;
 if public.markup_publish(id,b,'Stolen','x',10,10,img,thumb,true) then raise exception 'foreign write'; end if;
 if public.markup_unpublish(id,b) then raise exception 'foreign deletion'; end if;
 if not public.markup_publish(id,a,'Updated','Room 205',10,10,img,thumb,false) then raise exception 'owner update failed'; end if;
 if (public.markup_read(id)->>'title') is distinct from 'Updated' then raise exception 'update lost'; end if;
 -- Mutation and STABLE reads must be separate SQL statements, like separate API requests.
 if not public.markup_unpublish(id,a) then raise exception 'owner unpublish rejected'; end if;
 if public.markup_read(id) is not null then raise exception 'unpublished image still readable'; end if;
 if jsonb_array_length(public.markup_list(0))<>0 then raise exception 'unpublished record still listed'; end if;
 if public.markup_publish(id,a,'Delayed','x',10,10,img,thumb,false) then raise exception 'delayed autosave republished'; end if;
 if public.markup_publish(id,b,'Stolen','x',10,10,img,thumb,true) then raise exception 'foreign republish'; end if;
 if not public.markup_publish(id,a,'Again','',10,10,img,thumb,true) then raise exception 'explicit republish failed'; end if;
 if public.markup_publish(id,a,'Bad','',10,10,'data:image/svg+xml;base64,AA==',thumb,true) then raise exception 'invalid image accepted'; end if;
 begin
   perform * from markup_private.drawings;
   raise exception 'private table accessible';
 exception when insufficient_privilege then null;
 end;
end $$;
rollback;
