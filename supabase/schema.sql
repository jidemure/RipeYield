-- Ripeyield Supabase Schema
-- Run this once in your Supabase Dashboard -> SQL Editor -> New Query.

CREATE TABLE IF NOT EXISTS public.quote_submissions (
  id BIGSERIAL PRIMARY KEY,
  reference_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'booked', 'closed')),
  currency TEXT NOT NULL DEFAULT 'USD',
  service_id TEXT NOT NULL,
  service_name TEXT NOT NULL,
  project_type_id TEXT NOT NULL,
  project_type_label TEXT NOT NULL,
  items_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  total_usd INTEGER NOT NULL CHECK (total_usd >= 0),
  contact_name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  call_consent BOOLEAN NOT NULL DEFAULT FALSE,
  consent_text TEXT NOT NULL,
  consent_recorded_at TIMESTAMPTZ NOT NULL,
  source TEXT NOT NULL DEFAULT 'direct'
    CHECK (source IN ('direct', 'webhook')),
  webhook_delivered BOOLEAN NOT NULL DEFAULT FALSE,
  owner_email_sent BOOLEAN NOT NULL DEFAULT FALSE,
  client_email_sent BOOLEAN NOT NULL DEFAULT FALSE,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id BIGSERIAL PRIMARY KEY,
  reference_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'booked', 'closed')),
  contact_name TEXT NOT NULL,
  business_name TEXT NOT NULL DEFAULT '',
  contact_email TEXT NOT NULL,
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'direct'
    CHECK (source IN ('direct', 'webhook')),
  webhook_delivered BOOLEAN NOT NULL DEFAULT FALSE,
  owner_email_sent BOOLEAN NOT NULL DEFAULT FALSE,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quote_submissions_submitted_at
  ON public.quote_submissions (submitted_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_messages_submitted_at
  ON public.contact_messages (submitted_at DESC);

-- Enable Row Level Security (RLS).
-- No public/anon policies are added intentionally so customer contact info
-- can only be accessed via your Next.js server routes using SUPABASE_SERVICE_ROLE_KEY
-- after verifying the authenticated owner account.
ALTER TABLE public.quote_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
