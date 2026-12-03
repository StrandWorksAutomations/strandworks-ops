begin;

-- Only an original date with an explicit timezone can establish an instant.
-- Legacy relative labels have no observation time in the dashboard mirror.
create function public.kc_fb_original_post_instant(label text)
returns timestamptz language plpgsql stable strict security invoker set search_path = '' as $$
begin
  if label !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,6})?(Z|[+-][0-9]{2}:[0-5][0-9])$' then
    return null;
  end if;
  return label::timestamptz;
exception when data_exception then
  return null;
end;
$$;
revoke all on function public.kc_fb_original_post_instant(text) from public, anon, authenticated;
grant execute on function public.kc_fb_original_post_instant(text) to service_role;

create view public.kc_fb_flag_review_inbox with (security_invoker = true) as
with pending as (
  select p.*, public.kc_fb_original_post_instant(p.source_posted_at) as original_at
  from public.kc_fb_flagged_posts p
  where not exists (select 1 from public.kc_fb_flag_reviews r where r.flag_id = p.id)
), dated as (
  select pending.*, case when original_at <= least(flagged_at, now()) then original_at end as published_at
  from pending
)
select id, source_url, source_name, post_text, intent, bot_reason, bot_recommendation,
  source_posted_at, flagged_at, published_at,
  case
    when flagged_at <= now() - interval '120 hours' or published_at <= now() - interval '120 hours' then 'older'
    when bot_recommendation = 'check_date' or (bot_recommendation = 'add' and published_at is null) then 'date_checks'
    when bot_recommendation = 'add' then 'recommended'
    else 'other'
  end as queue_state
from dated;

revoke all on public.kc_fb_flag_review_inbox from public, anon, authenticated, service_role;
grant select on public.kc_fb_flag_review_inbox to service_role;
notify pgrst, 'reload schema';
commit;
