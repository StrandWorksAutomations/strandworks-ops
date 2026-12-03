begin;
do $test$
declare
  test_id constant text := '5f1234567890abcde0000001';
  test_url constant text := 'https://www.facebook.com/groups/example/posts/100';
  test_date constant text := '2026-11-28T10:30:00Z';
  sig constant text := 'public.kc_recheck_fb_flag_source(text,text,text,text,text,text,text,text,text)';
begin
  assert not has_function_privilege('anon', sig, 'execute');
  assert not has_function_privilege('authenticated', sig, 'execute');
  assert has_function_privilege('service_role', sig, 'execute');
  insert into public.kc_fb_flagged_posts
    (id, source_url, source_name, source_posted_at, flagged_at, bot_recommendation, bot_reason, post_text)
    values (test_id, test_url, 'Test group', test_date, now(), 'skip', 'Missing pay', 'Author and comments');
  assert public.kc_recheck_fb_flag_source(test_id, test_url, test_date, 'add', 'Missing pay', 'Author and comments',
    'add', 'Matching local contract', 'Original author') = 'changed';
  assert public.kc_recheck_fb_flag_source(test_id, test_url, test_date, 'skip', 'Changed reason', 'Author and comments',
    'add', 'Matching local contract', 'Original author') = 'changed';
  assert public.kc_recheck_fb_flag_source(test_id, test_url, test_date, 'skip', 'Missing pay', 'Different post text',
    'add', 'Matching local contract', 'Original author') = 'changed';
  assert public.kc_recheck_fb_flag_source(test_id, test_url, test_date, 'skip', 'Missing pay', 'Author and comments',
    'add', 'Matching local contract', 'Original author') = 'applied';
  assert public.kc_recheck_fb_flag_source(test_id, test_url, test_date, 'skip', 'Missing pay', 'Author and comments',
    'add', 'Matching local contract', 'Original author') = 'applied';
  assert (select post_text='Original author' and bot_recommendation='add'
    from public.kc_fb_flagged_posts where id=test_id);
  assert public.kc_review_fb_flag(test_id, 'skip', 'Owner note');
  assert public.kc_recheck_fb_flag_source(test_id, test_url, test_date, 'add', 'Matching local contract', 'Original author',
    'skip', 'Another reason', 'Another excerpt') = 'reviewed';
  assert (select notes='Owner note' from public.kc_fb_flag_reviews where flag_id=test_id);
end;
$test$;
rollback;
