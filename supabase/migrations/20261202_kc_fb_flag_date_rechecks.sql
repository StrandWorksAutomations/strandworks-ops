begin;

alter table public.kc_fb_flagged_posts drop constraint kc_fb_flagged_posts_bot_recommendation_check;
alter table public.kc_fb_flagged_posts add check (bot_recommendation in ('add','skip','check_date'));

update public.kc_fb_flagged_posts p set bot_recommendation = 'check_date'
where bot_recommendation = 'skip' and coalesce(source_posted_at, '') = ''
  and bot_reason = 'The original post did not show a usable publication date.'
  and not exists (select 1 from public.kc_fb_flag_reviews r where r.flag_id = p.id);

-- Serialize review and reassessment on the original card. A reviewed card stays as the owner saw it.
create or replace function public.kc_review_fb_flag(p_flag_id text, p_decision text, p_notes text)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if p_flag_id is null or p_decision is null or p_decision not in ('add','skip')
     or p_notes is null or length(p_notes) > 4000 then
    return false;
  end if;
  perform id from public.kc_fb_flagged_posts where id = p_flag_id for update;
  if not found then return false; end if;
  insert into public.kc_fb_flag_reviews (flag_id, decision, notes)
    values (p_flag_id, p_decision, p_notes) on conflict (flag_id) do nothing;
  if found then return true; end if;
  return exists (
    select 1 from public.kc_fb_flag_reviews
    where flag_id = p_flag_id and decision = p_decision and notes = p_notes
  );
end;
$$;

-- The worker has no direct update permission on cards. Only an unreviewed
-- date or incomplete-inspection hold can receive a replacement assessment.
create function public.kc_refresh_fb_flag_assessments(p_cards jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  card jsonb;
  changed integer := 0;
begin
  if jsonb_typeof(p_cards) is distinct from 'array' or jsonb_array_length(p_cards) > 50 then
    raise exception 'Expected at most 50 flag assessments';
  end if;
  for card in select value from jsonb_array_elements(p_cards) order by value->>'id' loop
    perform id from public.kc_fb_flagged_posts
    where id = card->>'id' and source_url = card->>'source_url' for update;
    if not found then raise exception 'Flag identity does not match'; end if;
    update public.kc_fb_flagged_posts p set
      bot_recommendation = card->>'bot_recommendation', bot_reason = card->>'bot_reason',
      post_text = card->>'post_text', source_posted_at = card->>'source_posted_at'
    where p.id = card->>'id' and (p.bot_recommendation = 'check_date' or
      p.bot_reason = 'The scanner flagged this question but could not finish checking the original post.')
      and not exists (select 1 from public.kc_fb_flag_reviews r where r.flag_id = p.id);
    if found then changed := changed + 1; end if;
  end loop;
  return changed;
end;
$$;
revoke all on function public.kc_refresh_fb_flag_assessments(jsonb) from public, anon, authenticated;
grant execute on function public.kc_refresh_fb_flag_assessments(jsonb) to service_role;
notify pgrst, 'reload schema';
commit;
