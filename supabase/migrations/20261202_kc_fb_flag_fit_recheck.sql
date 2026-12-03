begin;
-- Replace a saved machine opinion on the same dated card. Serialize with owner
-- decisions and require the original opinion so concurrent changes win.
create function public.kc_recheck_fb_flag_fit(p_id text, p_url text, p_date text, p_prior_reason text,
                                               p_vote text, p_reason text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  flag public.kc_fb_flagged_posts%rowtype;
begin
  if p_vote is null or p_vote not in ('add','skip') or coalesce(length(btrim(p_reason)),0) = 0
     or length(p_reason) > 1600 or coalesce(btrim(p_date),'') = '' then
    raise exception 'Invalid fit reassessment';
  end if;
  select * into flag from public.kc_fb_flagged_posts where id=p_id for update;
  if not found or flag.source_url is distinct from p_url or flag.source_posted_at is distinct from p_date then
    return 'changed';
  end if;
  if exists (select 1 from public.kc_fb_flag_reviews where flag_id=p_id) then return 'reviewed'; end if;
  if flag.bot_recommendation=p_vote and flag.bot_reason=p_reason then return 'applied'; end if;
  if flag.bot_recommendation<>'skip' or flag.bot_reason is distinct from p_prior_reason then return 'changed'; end if;
  update public.kc_fb_flagged_posts set bot_recommendation=p_vote,bot_reason=p_reason where id=p_id;
  return 'applied';
end;
$$;
revoke all on function public.kc_recheck_fb_flag_fit(text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.kc_recheck_fb_flag_fit(text,text,text,text,text,text) to service_role;
notify pgrst, 'reload schema';
commit;
