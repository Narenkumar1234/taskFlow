create extension if not exists "uuid-ossp"; insert into auth.users (id, email) values ('00000000-0000-0000-0000-000000000000', 'demo@example.com') on conflict (id) do nothing;
