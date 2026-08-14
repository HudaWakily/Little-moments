import type { Album, AlbumInsert, AlbumUpdate } from "@/lib/supabase/types";

export type AlbumServiceResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

export interface CreateAlbumInput {
  themeId: string;
  albumTitle: string;
  childName: string;
  birthDate?: string | null;
  birthPlace?: string | null;
  motherName?: string | null;
  currentAge?: string | null;
}

export type UpdateAlbumInput = Partial<
  Omit<CreateAlbumInput, "themeId">
> & {
  themeId?: string;
};

export type { Album, AlbumInsert, AlbumUpdate };

export const ALBUM_DRAFT_STATUS = "draft" as const;

export interface CreatedAlbum {
  id: string;
}
