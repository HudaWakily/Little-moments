import { getDatabaseErrorMessage } from "@/lib/database/errors";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SUPABASE_MESSAGES } from "@/lib/supabase/config";
import type { AlbumInsert } from "@/lib/supabase/types";
import { getAlbumServiceErrorMessage } from "@/src/lib/albums/service-errors";
import {
  ALBUM_DRAFT_STATUS,
  type AlbumServiceResult,
  type CreateAlbumInput,
  type CreatedAlbum,
} from "@/src/lib/albums/types";

function emptyToNull(value: string | null | undefined): string | null {
  if (!value || value.trim() === "") {
    return null;
  }

  return value.trim();
}

export function mapCreateAlbumInput(input: CreateAlbumInput): AlbumInsert {
  return {
    theme_id: input.themeId,
    album_title: input.albumTitle.trim(),
    child_name: input.childName.trim(),
    birth_date: emptyToNull(input.birthDate),
    birth_place: emptyToNull(input.birthPlace),
    mother_name: emptyToNull(input.motherName),
    current_age: emptyToNull(input.currentAge),
    status: ALBUM_DRAFT_STATUS,
  };
}

export async function createAlbum(
  input: CreateAlbumInput,
): Promise<AlbumServiceResult<CreatedAlbum>> {
  if (!isSupabaseConfigured()) {
    return {
      data: null,
      error: SUPABASE_MESSAGES.missingUrl,
    };
  }

  try {
    const supabase = createClient();
    const payload = mapCreateAlbumInput(input);

    const { data, error } = await supabase
      .from("albums")
      .insert(payload)
      .select("id")
      .single();

    if (error) {
      return {
        data: null,
        error: getDatabaseErrorMessage(error),
      };
    }

    return {
      data: { id: data.id },
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: getAlbumServiceErrorMessage(
        error,
        "Não foi possível criar o álbum. Tente novamente.",
      ),
    };
  }
}
