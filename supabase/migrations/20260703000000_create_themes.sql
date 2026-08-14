-- Themes metadata table.
-- Theme assets (covers, stickers) remain in public/themes/.
-- Do not seed this table from filesystem assets in migrations.

CREATE TABLE IF NOT EXISTS public.themes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.themes IS 'Theme metadata. Visual assets live in public/themes/.';
