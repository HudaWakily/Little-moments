-- Storage bucket and Row Level Security (development policies)

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'album-images',
  'album-images',
  FALSE,
  10485760,
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- Development policies: permissive while Authentication is not implemented.
-- Replace with user-scoped policies before production.
-- ---------------------------------------------------------------------------

ALTER TABLE public.themes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.album_photos ENABLE ROW LEVEL SECURITY;

-- themes
CREATE POLICY "dev_themes_select"
  ON public.themes
  FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "dev_themes_insert"
  ON public.themes
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "dev_themes_update"
  ON public.themes
  FOR UPDATE
  TO anon, authenticated
  USING (TRUE)
  WITH CHECK (TRUE);

CREATE POLICY "dev_themes_delete"
  ON public.themes
  FOR DELETE
  TO anon, authenticated
  USING (TRUE);

-- albums
CREATE POLICY "dev_albums_select"
  ON public.albums
  FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "dev_albums_insert"
  ON public.albums
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "dev_albums_update"
  ON public.albums
  FOR UPDATE
  TO anon, authenticated
  USING (TRUE)
  WITH CHECK (TRUE);

CREATE POLICY "dev_albums_delete"
  ON public.albums
  FOR DELETE
  TO anon, authenticated
  USING (TRUE);

-- album_photos
CREATE POLICY "dev_album_photos_select"
  ON public.album_photos
  FOR SELECT
  TO anon, authenticated
  USING (TRUE);

CREATE POLICY "dev_album_photos_insert"
  ON public.album_photos
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "dev_album_photos_update"
  ON public.album_photos
  FOR UPDATE
  TO anon, authenticated
  USING (TRUE)
  WITH CHECK (TRUE);

CREATE POLICY "dev_album_photos_delete"
  ON public.album_photos
  FOR DELETE
  TO anon, authenticated
  USING (TRUE);

-- storage.objects (album-images bucket)
CREATE POLICY "dev_album_images_select"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'album-images');

CREATE POLICY "dev_album_images_insert"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'album-images');

CREATE POLICY "dev_album_images_update"
  ON storage.objects
  FOR UPDATE
  TO anon, authenticated
  USING (bucket_id = 'album-images')
  WITH CHECK (bucket_id = 'album-images');

CREATE POLICY "dev_album_images_delete"
  ON storage.objects
  FOR DELETE
  TO anon, authenticated
  USING (bucket_id = 'album-images');
