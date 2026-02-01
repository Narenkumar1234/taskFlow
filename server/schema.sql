-- Enable Row Level Security (RLS) recommended for production, 
-- but for this MVP/Demo we can keep it simple or enable it with broad policies.

-- 1. Create a table for storing Connected Accounts (Zoho, Google credentials)
-- We store sensitive tokens. In production, 'access_token' and 'refresh_token' should be encrypted.
create table connected_accounts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null,
  provider text not null, -- 'zoho', 'google'
  access_token text,
  refresh_token text,
  expires_at bigint, -- Timestamp when token expires
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, provider)
);

-- 2. Create a table for Tasks
create table tasks (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null,
  title text not null,
  description text,
  status text default 'open', -- 'open', 'completed'
  due_date timestamp with time zone,
  
  -- Sync fields
  provider text default 'local', -- 'local', 'zoho', 'google'
  remote_id text, -- ID from the external provider
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Enable RLS (Optional but good practice)
alter table connected_accounts enable row level security;
alter table tasks enable row level security;

-- Policy: Users can only see their own data
create policy "Users can view their own connected accounts" on connected_accounts for all using (auth.uid() = user_id);
create policy "Users can view their own tasks" on tasks for all using (auth.uid() = user_id);
