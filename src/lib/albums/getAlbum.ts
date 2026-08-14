import { getDatabaseErrorMessage } from "@/lib/database/errors";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SUPABASE_MESSAGES } from "@/lib/supabase/config";
import type { Album, AlbumServiceResult } from "@/src/lib/albums/types";

export async function getAlbum(
  albumId: string,
): Promise<AlbumServiceResult<Album>> {
  if (!isSupabaseConfigured()) {
    return {
      data: null,
      error: SUPABASE_MESSAGES.missingUrl,
    };
  }

  try {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("albums")
      .select("*")
      .eq("id", albumId)
      .maybeSingle();

    if (error) {
      return {
        data: null,
        error: getDatabaseErrorMessage(error),
      };
    }

    if (!data) {
      return {
        data: null,
        error: "Álbum não encontrado.",
      };
    }

    return {
      data,
      error: null,
    };
  } catch {
    return {
      data: null,
      error: "Não foi possível carregar o álbum. Tente novamente.",
    };
  }
}
