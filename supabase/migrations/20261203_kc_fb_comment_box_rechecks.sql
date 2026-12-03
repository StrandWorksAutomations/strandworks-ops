begin;

-- A later original-post inspection may resolve an unverified comment box.
create or replace function public.kc_refresh_fb_flag_assessments(p_cards jsonb)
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
      p.bot_reason = 'The scanner flagged this question but could not finish checking the original post.' or
      (p.bot_recommendation = 'skip' and p.bot_reason in (
        'A comment box for this post could not be verified. The scanner will recheck.',
        'Facebook limits who can comment on this original post. A comment box for this post could not be verified. The scanner will recheck.',
        'The original post has closed comments or no visible comment box.'
      )))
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
