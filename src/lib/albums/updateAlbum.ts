import { getDatabaseErrorMessage } from "@/lib/database/errors";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SUPABASE_MESSAGES } from "@/lib/supabase/config";
import type { AlbumUpdate } from "@/lib/supabase/types";
import { getAlbum } from "@/src/lib/albums/getAlbum";
import { getAlbumServiceErrorMessage } from "@/src/lib/albums/service-errors";
import {
  type Album,
  type AlbumServiceResult,
  type UpdateAlbumInput,
} from "@/src/lib/albums/types";

function emptyToNull(value: string | null | undefined): string | null | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (!value || value.trim() === "") {
    return null;
  }

  return value.trim();
}

export function mapUpdateAlbumInput(input: UpdateAlbumInput): AlbumUpdate {
  const updates: AlbumUpdate = {};

  if (input.themeId !== undefined) updates.theme_id = input.themeId;
  if (input.albumTitle !== undefined) updates.album_title = input.albumTitle.trim();
  if (input.childName !== undefined) updates.child_name = input.childName.trim();
  if (input.birthDate !== undefined) updates.birth_date = emptyToNull(input.birthDate);
  if (input.birthPlace !== undefined) updates.birth_place = emptyToNull(input.birthPlace);
  if (input.motherName !== undefined) updates.mother_name = emptyToNull(input.motherName);
  if (input.currentAge !== undefined) updates.current_age = emptyToNull(input.currentAge);

  return updates;
}

export async function updateAlbum(
  albumId: string,
  input: UpdateAlbumInput,
): Promise<AlbumServiceResult<Album>> {
  if (!isSupabaseConfigured()) {
    return {
      data: null,
      error: SUPABASE_MESSAGES.missingUrl,
    };
  }

  const updates = mapUpdateAlbumInput(input);

  if (Object.keys(updates).length === 0) {
    return getAlbum(albumId);
  }

  try {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("albums")
      .update(updates)
      .eq("id", albumId)
      .select("*")
      .single();

    if (error) {
      return {
        data: null,
        error: getDatabaseErrorMessage(error),
      };
    }

    return {
      data,
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: getAlbumServiceErrorMessage(
        error,
        "Não foi possível atualizar o álbum. Tente novamente.",
      ),
    };
  }
}
