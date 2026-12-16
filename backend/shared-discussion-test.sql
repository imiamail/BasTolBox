begin;
set local role anon;
do $$
declare i text:='qa-discussion-12345'; a text:=repeat('a',64); b text:=repeat('b',64); im text:='data:image/png;base64,AA=='; th text:='data:image/jpeg;base64,AA=='; n bigint;
begin
 if public.markup_comment_add(i,'qa-comment-12345','Colleague','Hello') then raise exception 'comment on private'; end if;
 if not public.markup_publish_named(i,a,'Drawing','Owner note',10,10,im,th,true,'Owner') then raise exception 'publish'; end if;
 if (public.markup_read(i)->>'author') is distinct from 'Owner' then raise exception 'author'; end if;
 if public.markup_publish_named(i,b,'Wrong','',10,10,im,th,true,'Other') then raise exception 'foreign rename';end if;
 if not public.markup_comment_add(i,'qa-comment-12345','Colleague','Hello') then raise exception 'add';end if;
 if not public.markup_comment_add(i,'qa-comment-12345','Colleague','Hello') then raise exception 'retry';end if;
 if jsonb_array_length(public.markup_discuss(i))<>1 then raise exception 'duplicate';end if;
 select (public.markup_discuss(i)->0->>'seq')::bigint into n;
 if (public.markup_activity(array[i])->0->>'last_seq')::bigint<>n then raise exception 'activity';end if;
 if public.markup_comment_remove(i,b,n) then raise exception 'foreign delete';end if;
 if not public.markup_comment_remove(i,a,n) then raise exception 'moderation';end if;
 if not public.markup_comment_add(i,'qa-comment-67890','Colleague','Again') then raise exception 'second comment';end if;
 if not public.markup_unpublish(i,a) then raise exception 'unpublish';end if;
 if public.markup_discuss(i) is not null then raise exception 'private discussion leak';end if;
 if public.markup_comment_add(i,'qa-comment-11111','Colleague','Hidden') then raise exception 'hidden write';end if;
 begin perform * from markup_private.comments; raise exception 'direct access'; exception when insufficient_privilege then null;end;
end $$;
rollback;
