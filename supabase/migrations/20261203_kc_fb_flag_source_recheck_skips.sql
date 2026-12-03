begin;

-- Reassess an unreviewed hold or recommendation using the original author's words.
-- An explicit previous vote, excerpt and reason protect concurrent machine changes.
create or replace function public.kc_recheck_fb_flag_source(
  p_id text, p_url text, p_date text, p_prior_vote text, p_prior_reason text,
  p_prior_text text, p_vote text, p_reason text, p_text text
) returns text language plpgsql security definer set search_path = '' as $$
declare
  card public.kc_fb_flagged_posts%rowtype;
begin
  if p_prior_vote is null or p_prior_vote not in ('add','skip') or p_vote is null or p_vote not in ('add','skip')
     or coalesce(btrim(p_date),'') = '' or coalesce(btrim(p_reason),'') = ''
     or length(p_reason) > 1600 or coalesce(btrim(p_text),'') = '' or length(p_text) > 12000 then
    raise exception 'Invalid source reassessment';
  end if;
  select * into card from public.kc_fb_flagged_posts where id = p_id for update;
  if not found or card.source_url is distinct from p_url or card.source_posted_at is distinct from p_date then
    return 'changed';
  end if;
  if exists (select 1 from public.kc_fb_flag_reviews where flag_id = p_id) then
    return 'reviewed';
  end if;
  if card.bot_recommendation = p_vote and card.bot_reason = p_reason and card.post_text = p_text then
    return 'applied';
  end if;
  if card.bot_recommendation is distinct from p_prior_vote or card.bot_reason is distinct from p_prior_reason
     or card.post_text is distinct from p_prior_text then
    return 'changed';
  end if;
  update public.kc_fb_flagged_posts
     set post_text = p_text, bot_recommendation = p_vote, bot_reason = p_reason
   where id = p_id;
  return 'applied';
end;
$$;
revoke all on function public.kc_recheck_fb_flag_source(text,text,text,text,text,text,text,text,text)
  from public, anon, authenticated;
grant execute on function public.kc_recheck_fb_flag_source(text,text,text,text,text,text,text,text,text) to service_role;
notify pgrst, 'reload schema';
commit;
