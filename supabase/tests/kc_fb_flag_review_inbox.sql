-- Run against a migrated test database. The transaction rolls back all fixtures.
begin;
create temporary table inbox_cases (n int primary key, vote text, label text, captured timestamptz, expected text);
insert into inbox_cases values
  (1, 'add', to_jsonb(now() - interval '1 hour') #>> '{}', now(), 'recommended'),
  (2, 'add', to_jsonb(now() - interval '120 hours') #>> '{}', now(), 'older'),
  (3, 'add', to_jsonb(now() - interval '120 hours' + interval '1 microsecond') #>> '{}', now(), 'recommended'),
  (4, 'add', to_jsonb(now() + interval '1 hour') #>> '{}', now(), 'date_checks'),
  (5, 'add', to_jsonb(now() - interval '1 hour') #>> '{}', now() - interval '2 hours', 'date_checks'),
  (6, 'add', '2 hours ago', now(), 'date_checks'),
  (7, 'add', '2026-02-31T12:00:00+00:00', now(), 'date_checks'),
  (8, 'add', null, now(), 'date_checks'),
  (9, 'check_date', '', now(), 'date_checks'),
  (10, 'check_date', '', now() - interval '121 hours', 'older'),
  (11, 'skip', to_jsonb(now() - interval '1 hour') #>> '{}', now(), 'other'),
  (12, 'add', '2026-12-02T20:00:00', now(), 'date_checks'),
  (13, 'add', '2026-12-02T24:00:00Z', now(), 'date_checks');
-- Older captures contain newer original posts. Some originals share a timestamp.
insert into inbox_cases
select n, 'add', to_jsonb(now() - interval '1 hour' - ((130 - n) / 2) * interval '1 minute') #>> '{}',
  now() - (n - 100) * interval '1 minute', 'recommended' from generate_series(100, 129) n;

insert into public.kc_fb_flagged_posts
  (id, source_url, source_name, post_text, bot_reason, bot_recommendation, source_posted_at, flagged_at)
select substr(md5('inbox-test-' || n), 1, 24), 'https://www.facebook.com/groups/demo/posts/' || n || '/',
  'Example group', 'Example post', 'Example reason', vote, label, captured from inbox_cases;

do $$
declare reviewed_id text := substr(md5('inbox-test-1'), 1, 24);
begin
  if exists (select 1 from inbox_cases c left join public.kc_fb_flag_review_inbox q
    on q.id = substr(md5('inbox-test-' || c.n), 1, 24) where q.queue_state is distinct from c.expected) then
    raise exception 'Inbox classified a fixture incorrectly';
  end if;
  if public.kc_fb_original_post_instant('2026-12-02T13:14:15.123456-05:00')
       is distinct from '2026-12-02T18:14:15.123456Z'::timestamptz then
    raise exception 'Explicit offsets and microseconds must be preserved';
  end if;
  if (select count(distinct id) from (
    with eligible as (
      select q.id, q.published_at from public.kc_fb_flag_review_inbox q join inbox_cases c
        on q.id = substr(md5('inbox-test-' || c.n), 1, 24) where q.queue_state = 'recommended'
    ), first_page as (
      select * from eligible order by published_at desc, id desc limit 20
    ), cursor_row as (
      select * from first_page order by published_at, id limit 1
    )
    select id from first_page union all
    select e.id from eligible e, cursor_row c where (e.published_at, e.id) < (c.published_at, c.id)
  ) as pages) <> 32 then
    raise exception 'Publication-time pages lost or repeated an eligible card';
  end if;
  if not public.kc_review_fb_flag(reviewed_id, 'skip', 'Keep my exact notes') then
    raise exception 'Could not save an owner review';
  end if;
  if exists (select 1 from public.kc_fb_flag_review_inbox where id = reviewed_id) then
    raise exception 'An owner-reviewed card remained in the inbox';
  end if;
  if not exists (select 1 from public.kc_fb_flag_reviews where flag_id = reviewed_id
    and decision = 'skip' and notes = 'Keep my exact notes') then
    raise exception 'Owner feedback changed';
  end if;
  if has_table_privilege('anon', 'public.kc_fb_flag_review_inbox', 'select') or
     has_table_privilege('authenticated', 'public.kc_fb_flag_review_inbox', 'select') or
     not has_table_privilege('service_role', 'public.kc_fb_flag_review_inbox', 'select') then
    raise exception 'Inbox visibility differs from private review access';
  end if;
end;
$$;
rollback;
