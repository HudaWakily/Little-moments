-- Albums and album photos

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TABLE IF NOT EXISTS public.albums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  theme_id TEXT NOT NULL REFERENCES public.themes(id),
  album_title TEXT NOT NULL,
  child_name TEXT NOT NULL,
  birth_date DATE,
  birth_place TEXT,
  mother_name TEXT,
  current_age TEXT,
  cover_photo_id UUID,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.album_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id UUID NOT NULL REFERENCES public.albums(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_cover BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.albums
  ADD CONSTRAINT albums_cover_photo_id_fkey
  FOREIGN KEY (cover_photo_id)
  REFERENCES public.album_photos(id)
  ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS albums_theme_id_idx ON public.albums(theme_id);
CREATE INDEX IF NOT EXISTS albums_status_idx ON public.albums(status);
CREATE INDEX IF NOT EXISTS album_photos_album_id_idx ON public.album_photos(album_id);
CREATE INDEX IF NOT EXISTS album_photos_album_id_display_order_idx
  ON public.album_photos(album_id, display_order);

CREATE TRIGGER albums_set_updated_at
  BEFORE UPDATE ON public.albums
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

COMMENT ON TABLE public.albums IS 'Memory albums created by users.';
COMMENT ON TABLE public.album_photos IS 'Photos belonging to an album.';
