/*
# Auto-promote first user to admin

1. Overview
Creates a trigger that promotes the very first user who signs up to admin role.
This ensures the platform has an admin from the start without manual intervention.
Subsequent users remain 'user' role by default.

2. Security
The trigger only runs on INSERT (new user creation) and only promotes if no other
profiles exist yet (COUNT = 0 after insert). This is a one-time bootstrap mechanism.
*/

CREATE OR REPLACE FUNCTION public.auto_promote_first_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  profile_count int;
BEGIN
  SELECT COUNT(*) INTO profile_count FROM public.profiles;
  IF profile_count = 1 THEN
    UPDATE public.profiles SET role = 'admin' WHERE id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS auto_promote_first_user ON public.profiles;
CREATE TRIGGER auto_promote_first_user
  AFTER INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.auto_promote_first_user();
