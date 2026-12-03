begin;
-- Earlier reconstructed flags used separate messages before the original-page
-- scanner recorded its date-check reason. Their source date was never saved.
update public.kc_fb_flagged_posts p set bot_recommendation = 'check_date',
  bot_reason = 'Date needs checking. The earlier scan saved an excerpt but could not confirm when Facebook published this post.'
where p.bot_recommendation = 'skip' and coalesce(p.source_posted_at, '') = ''
  and p.bot_reason in (
    'The earlier scan could not confirm that this post met its three-day intake window. Only a saved excerpt is available here.',
    'The earlier scan opened this post but did not save a matching reply. Check the original and any supporting job or resource before drafting. Only a saved excerpt is available here.'
  )
  and not exists (select 1 from public.kc_fb_flag_reviews r where r.flag_id = p.id);
commit;
