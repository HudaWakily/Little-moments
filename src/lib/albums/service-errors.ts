import { SUPABASE_MESSAGES, SupabaseNotConfiguredError } from "@/lib/supabase/config";

function isFetchFailure(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }

  const message = error.message.toLowerCase();

  return (
    error.name === "TypeError" &&
    (message.includes("failed to fetch") ||
      message.includes("fetch failed") ||
      message.includes("network"))
  );
}

export function getAlbumServiceErrorMessage(
  error: unknown,
  fallbackMessage: string,
): string {
  if (error instanceof SupabaseNotConfiguredError) {
    return error.message;
  }

  if (isFetchFailure(error)) {
    return SUPABASE_MESSAGES.connectionFailed;
  }

  if (error instanceof Error && error.message.trim() !== "") {
    return error.message;
  }

  return fallbackMessage;
}
