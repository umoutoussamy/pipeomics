-- Accounts: people and their sessions (tables used by Better Auth, which needs these column names),
-- then what PipeOmics keeps for them: saved pipelines, corrections of tool pages, reports, staff log.
--
-- A team will be its own table with its members and its own plan: nothing here ties a person to one team.

create table users (
  id text primary key,
  name text not null,
  email text not null unique,
  "emailVerified" boolean not null,
  image text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  organisation text not null default '',
  role text not null default 'user' check (role in ('user', 'moderator', 'admin')),
  plan text not null default 'free' check (plan in ('free', 'pro')),
  -- Set once the person has been through the welcome page.
  welcomed boolean not null default false
);

create table sessions (
  id text primary key,
  "expiresAt" timestamptz not null,
  token text not null unique,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null,
  "ipAddress" text,
  "userAgent" text,
  "userId" text not null references users (id) on delete cascade
);
create index sessions_user on sessions ("userId");

create table accounts (
  id text primary key,
  "accountId" text not null,
  "providerId" text not null,
  "userId" text not null references users (id) on delete cascade,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  scope text,
  password text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null
);
create index accounts_user on accounts ("userId");

create table verifications (
  id text primary key,
  identifier text not null,
  value text not null,
  "expiresAt" timestamptz not null,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);
create index verifications_identifier on verifications (identifier);

create table rate_limits (
  id text primary key,
  key text not null unique,
  count integer not null,
  "lastRequest" bigint not null
);

create table pipelines (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  pipeline jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index pipelines_user on pipelines (user_id, updated_at desc);

-- Only the corrected fields of a tool page; the rest still comes from the catalog.
create table tool_corrections (
  tool_id text primary key,
  fields jsonb not null,
  updated_by text references users (id) on delete set null,
  updated_at timestamptz not null default now()
);
create index tool_corrections_author on tool_corrections (updated_by);

create table reports (
  id bigint generated always as identity primary key,
  tool_id text not null,
  kind text not null check (kind in ('wrong', 'missing', 'link', 'other')),
  message text not null check (char_length(message) between 1 and 2000),
  reporter_id text references users (id) on delete set null,
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  created_at timestamptz not null default now(),
  handled_at timestamptz
);
create index reports_status on reports (status, created_at desc);
create index reports_reporter on reports (reporter_id);

-- Every action of a moderator or an admin.
create table staff_log (
  id bigint generated always as identity primary key,
  actor_id text references users (id) on delete set null,
  action text not null,
  -- A tool id, or the id of the person whose role changed.
  target text not null,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index staff_log_actor on staff_log (actor_id);
