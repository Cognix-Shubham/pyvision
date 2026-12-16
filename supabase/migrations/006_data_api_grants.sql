-- Grant Data API privileges to Supabase roles while relying on RLS for row-level authorization.
grant usage on schema public to anon, authenticated, service_role;

grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant all privileges on all routines in schema public to service_role;

grant select on public.courses, public.modules, public.lessons, public.questions, public.achievements to anon;

grant select, insert, update, delete on public.courses, public.modules, public.lessons, public.questions, public.achievements to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert on public.submissions to authenticated;
grant select, insert, update on public.lesson_progress, public.course_progress, public.user_settings to authenticated;
grant select on public.user_achievements to authenticated;
