export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AlbumStatus = "draft" | "published" | "archived";

export interface Database {
  public: {
    Tables: {
      themes: {
        Row: {
          id: string;
          name: string;
          description: string;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          description?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      albums: {
        Row: {
          id: string;
          theme_id: string;
          album_title: string;
          child_name: string;
          birth_date: string | null;
          birth_place: string | null;
          mother_name: string | null;
          current_age: string | null;
          cover_photo_id: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          theme_id: string;
          album_title: string;
          child_name: string;
          birth_date?: string | null;
          birth_place?: string | null;
          mother_name?: string | null;
          current_age?: string | null;
          cover_photo_id?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          theme_id?: string;
          album_title?: string;
          child_name?: string;
          birth_date?: string | null;
          birth_place?: string | null;
          mother_name?: string | null;
          current_age?: string | null;
          cover_photo_id?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "albums_theme_id_fkey";
            columns: ["theme_id"];
            isOneToOne: false;
            referencedRelation: "themes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "albums_cover_photo_id_fkey";
            columns: ["cover_photo_id"];
            isOneToOne: false;
            referencedRelation: "album_photos";
            referencedColumns: ["id"];
          },
        ];
      };
      album_photos: {
        Row: {
          id: string;
          album_id: string;
          image_url: string;
          display_order: number;
          is_cover: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          album_id: string;
          image_url: string;
          display_order?: number;
          is_cover?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          album_id?: string;
          image_url?: string;
          display_order?: number;
          is_cover?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "album_photos_album_id_fkey";
            columns: ["album_id"];
            isOneToOne: false;
            referencedRelation: "albums";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      set_updated_at: {
        Args: Record<string, never>;
        Returns: undefined;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export interface SupabaseConnectionResult {
  success: boolean;
  message: string;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

export type SupabaseConfigResult =
  | { configured: true; config: SupabaseConfig }
  | { configured: false; error: string };

export type SupabaseClient = import("@supabase/supabase-js").SupabaseClient<Database>;

export type Theme = Database["public"]["Tables"]["themes"]["Row"];
export type ThemeInsert = Database["public"]["Tables"]["themes"]["Insert"];
export type ThemeUpdate = Database["public"]["Tables"]["themes"]["Update"];

export type Album = Database["public"]["Tables"]["albums"]["Row"];
export type AlbumInsert = Database["public"]["Tables"]["albums"]["Insert"];
export type AlbumUpdate = Database["public"]["Tables"]["albums"]["Update"];

export type AlbumPhoto = Database["public"]["Tables"]["album_photos"]["Row"];
export type AlbumPhotoInsert = Database["public"]["Tables"]["album_photos"]["Insert"];
export type AlbumPhotoUpdate = Database["public"]["Tables"]["album_photos"]["Update"];

export type AlbumWithPhotos = Album & {
  album_photos: AlbumPhoto[];
};

export const STORAGE_BUCKETS = {
  albumImages: "album-images",
} as const;
