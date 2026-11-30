begin;

-- The scanner writes the first completed assessment for a post. Keeping that
-- assessment immutable preserves exactly what the owner was asked to judge.
create table public.kc_fb_flagged_posts (
  id text primary key check (id ~ '^[0-9a-f]{24}$'),
  source_url text not null check (length(source_url) <= 2048 and
    source_url ~ '^https://www\.facebook\.com/groups/[a-zA-Z0-9._-]+/(posts|permalink)/[a-zA-Z0-9]+/?$'),
  source_name text not null check (length(btrim(source_name)) > 0 and length(source_name) <= 512),
  post_text text not null check (length(btrim(post_text)) > 0 and length(post_text) <= 12000),
  intent text not null default '' check (length(intent) <= 160),
  bot_recommendation text not null check (bot_recommendation in ('add','skip')),
  bot_reason text not null check (length(btrim(bot_reason)) > 0 and length(bot_reason) <= 1600),
  source_posted_at text check (length(source_posted_at) <= 200),
  flagged_at timestamptz not null
);
create index kc_fb_flags_by_time on public.kc_fb_flagged_posts (flagged_at desc, id desc);

create table public.kc_fb_flag_reviews (
  flag_id text primary key references public.kc_fb_flagged_posts(id),
  decision text not null check (decision in ('add','skip')),
  notes text not null default '' check (length(notes) <= 4000),
  decided_at timestamptz not null default clock_timestamp(),
  applied_at timestamptz,
  result text check (length(btrim(result)) > 0 and length(result) <= 1600),
  check ((applied_at is null) = (result is null))
);
create index kc_fb_reviews_by_time on public.kc_fb_flag_reviews (decided_at desc, flag_id desc);
create index kc_fb_reviews_pending on public.kc_fb_flag_reviews (decided_at, flag_id)
  where applied_at is null;

alter table public.kc_fb_flagged_posts enable row level security;
alter table public.kc_fb_flag_reviews enable row level security;
revoke all on public.kc_fb_flagged_posts, public.kc_fb_flag_reviews
  from public, anon, authenticated, service_role;
grant select, insert on public.kc_fb_flagged_posts to service_role;
grant select, update (applied_at, result) on public.kc_fb_flag_reviews to service_role;

-- The passkey-protected owner endpoint calls this with service credentials.
-- The unique key serializes decisions from two tabs. A matching retry after
-- an interrupted response succeeds without changing the original decision time.
create function public.kc_review_fb_flag(p_flag_id text, p_decision text, p_notes text)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if p_flag_id is null or p_decision is null or p_decision not in ('add','skip')
     or p_notes is null or length(p_notes) > 4000 then
    return false;
  end if;
  insert into public.kc_fb_flag_reviews (flag_id, decision, notes)
    select id, p_decision, p_notes from public.kc_fb_flagged_posts where id = p_flag_id
    on conflict (flag_id) do nothing;
  if found then return true; end if;
  return exists (
    select 1 from public.kc_fb_flag_reviews
    where flag_id = p_flag_id and decision = p_decision and notes = p_notes
  );
end;
$$;
revoke all on function public.kc_review_fb_flag(text, text, text) from public, anon, authenticated;
grant execute on function public.kc_review_fb_flag(text, text, text) to service_role;

notify pgrst, 'reload schema';
commit;
