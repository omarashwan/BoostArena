import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://tmncixxsoqdiggqdpnnj.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtbmNpeHhzb3FkaWdncWRwbm5qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzMDcxODAsImV4cCI6MjA5OTg4MzE4MH0.2M6pb_ary5yTbrGsr7sGo8HFKcWa5FoTTEjfjbQ0bBU'
);

const email = `qa-${Date.now()}@example.com`;
const password = 'StrongPassw0rd!12345';

const signup = await supabase.auth.signUp({
  email,
  password,
  options: { data: { display_name: 'QA Tester' } },
});

const signin = await supabase.auth.signInWithPassword({ email, password });

console.log(JSON.stringify({
  email,
  signupError: signup.error ? signup.error.message : null,
  signupUser: Boolean(signup.data?.user),
  signupSession: Boolean(signup.data?.session),
  signinError: signin.error ? signin.error.message : null,
  signinSession: Boolean(signin.data?.session),
}));
