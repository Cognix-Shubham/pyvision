-- Allow users to persist both 'dark' and 'light' themes in user_settings.
alter table public.user_settings
  drop constraint if exists user_settings_theme_check;

alter table public.user_settings
  add constraint user_settings_theme_check check (theme in ('dark', 'light'));
