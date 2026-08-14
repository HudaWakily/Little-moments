import type { PostgrestError } from "@supabase/supabase-js";

export class DatabaseError extends Error {
  readonly code: string | undefined;

  constructor(message: string, code?: string) {
    super(message);
    this.name = "DatabaseError";
    this.code = code;
  }
}

export function isPostgrestError(error: unknown): error is PostgrestError {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    "message" in error
  );
}

export function getDatabaseErrorMessage(error: PostgrestError): string {
  switch (error.code) {
    case "23503":
      return "Referência inválida. Verifique se o tema ou álbum existe.";
    case "23505":
      return "Este registro já existe.";
    case "PGRST116":
      return "Registro não encontrado.";
    default:
      return error.message || "Ocorreu um erro ao acessar o banco de dados.";
  }
}

export function handleDatabaseError(error: PostgrestError): never {
  throw new DatabaseError(getDatabaseErrorMessage(error), error.code);
}

export type DbResult<T> =
  | { data: T; error: null }
  | { data: null; error: DatabaseError };

export function toDbResult<T>(
  data: T | null,
  error: PostgrestError | null,
): DbResult<T> {
  if (error) {
    return {
      data: null,
      error: new DatabaseError(getDatabaseErrorMessage(error), error.code),
    };
  }

  if (data === null) {
    return {
      data: null,
      error: new DatabaseError("Registro não encontrado.", "PGRST116"),
    };
  }

  return { data, error: null };
}

export function failDbResult<T>(error: PostgrestError): DbResult<T> {
  return {
    data: null,
    error: new DatabaseError(getDatabaseErrorMessage(error), error.code),
  };
}

export function okDbResult<T>(data: T): DbResult<T> {
  return { data, error: null };
}
