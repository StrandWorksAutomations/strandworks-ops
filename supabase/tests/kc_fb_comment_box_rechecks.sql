begin;
do $test$
declare
  ident constant text := '5f1234567890abcde0000002';
  url constant text := 'https://www.facebook.com/groups/example/posts/101';
  signature constant text := 'public.kc_refresh_fb_flag_assessments(jsonb)';
  holds constant text[] := array[
    'A comment box for this post could not be verified. The scanner will recheck.',
    'Facebook limits who can comment on this original post. A comment box for this post could not be verified. The scanner will recheck.',
    'The original post has closed comments or no visible comment box.'
  ];
  reason text;
  replacement jsonb := jsonb_build_array(jsonb_build_object(
    'id',ident, 'source_url',url, 'bot_recommendation','add', 'bot_reason','Matching contract',
    'post_text','Original question', 'source_posted_at','2026-12-02T12:00:00Z'));
begin
  assert not has_function_privilege('anon',signature,'execute');
  assert not has_function_privilege('authenticated',signature,'execute');
  assert has_function_privilege('service_role',signature,'execute');
  insert into public.kc_fb_flagged_posts(id, source_url, source_name, post_text, flagged_at, bot_recommendation, bot_reason)
    values (ident,url,'Test group','Original question',now(),'skip','Unrelated reason');
  assert public.kc_refresh_fb_flag_assessments(replacement)=0;
  foreach reason in array holds loop
    update public.kc_fb_flagged_posts set bot_recommendation='add', bot_reason=reason where id=ident;
    assert public.kc_refresh_fb_flag_assessments(replacement)=0;
    update public.kc_fb_flagged_posts set bot_recommendation='skip', bot_reason=reason||' extra' where id=ident;
    assert public.kc_refresh_fb_flag_assessments(replacement)=0;
    update public.kc_fb_flagged_posts set bot_reason=reason where id=ident;
    assert public.kc_refresh_fb_flag_assessments(replacement)=1;
    assert public.kc_refresh_fb_flag_assessments(replacement)=0;
  end loop;
  update public.kc_fb_flagged_posts set bot_recommendation='skip', bot_reason='Facebook confirmed comments are closed.' where id=ident;
  assert public.kc_refresh_fb_flag_assessments(replacement)=0;
  update public.kc_fb_flagged_posts set bot_recommendation='check_date' where id=ident;
  assert public.kc_refresh_fb_flag_assessments(replacement)=1;
  update public.kc_fb_flagged_posts set bot_recommendation='skip', bot_reason='The scanner flagged this question but could not finish checking the original post.' where id=ident;
  assert public.kc_refresh_fb_flag_assessments(replacement)=1;
  update public.kc_fb_flagged_posts set bot_recommendation='skip', bot_reason=holds[1] where id=ident;
  insert into public.kc_fb_flag_reviews(flag_id,decision,notes) values(ident,'skip','Fixture');
  assert public.kc_refresh_fb_flag_assessments(replacement)=0;
  assert (select bot_reason=holds[1] and bot_recommendation='skip' from public.kc_fb_flagged_posts where id=ident);
  assert (select notes='Fixture' from public.kc_fb_flag_reviews where flag_id=ident);
end;
$test$;
rollback;
