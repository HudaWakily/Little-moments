import { createClient } from "@/lib/supabase/server";
import { UPLOAD_CONFIG } from "@/src/lib/upload/types";
import type { SupabaseClient } from "@/lib/supabase/types";

export async function getStorageImageUrl(
  client: SupabaseClient,
  storagePath: string,
): Promise<string | null> {
  const { data, error } = await client.storage
    .from(UPLOAD_CONFIG.bucket)
    .createSignedUrl(storagePath, 60 * 60);

  if (error || !data?.signedUrl) {
    const { data: publicData } = client.storage
      .from(UPLOAD_CONFIG.bucket)
      .getPublicUrl(storagePath);

    return publicData.publicUrl || null;
  }

  return data.signedUrl;
}

export async function resolveStorageImageUrls(
  client: SupabaseClient,
  storagePaths: string[],
): Promise<Record<string, string>> {
  const uniquePaths = [...new Set(storagePaths)];
  const entries = await Promise.all(
    uniquePaths.map(async (path) => {
      const url = await getStorageImageUrl(client, path);
      return [path, url] as const;
    }),
  );

  return Object.fromEntries(
    entries.filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
}

export async function createPreviewSupabaseClient() {
  return createClient();
}
