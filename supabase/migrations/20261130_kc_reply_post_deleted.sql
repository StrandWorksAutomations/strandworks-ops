begin;
set local lock_timeout = '5s';

alter table public.kc_fb_reply_dismissals
  drop constraint kc_fb_reply_dismissals_reason_check,
  add constraint kc_fb_reply_dismissals_reason_check
    check (reason in ('No real match','Wrong facts','Already answered','Post was deleted','Bad tone','Not worth it'));

commit;
