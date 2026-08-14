export type FeatureIcon = "upload" | "palette" | "document";

export interface Feature {
  title: string;
  description: string;
  icon: FeatureIcon;
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  coverUrl: string | null;
  emoji: string;
  defaultTitle: string;
}

export interface AlbumPhoto {
  id: string;
  file: File;
  previewUrl: string;
}

export interface AlbumFormData {
  childName: string;
  birthDate: string;
  albumTitle: string;
  photos: AlbumPhoto[];
  coverPhotoId: string;
}

export type AlbumFormErrors = Partial<Record<keyof AlbumFormData, string>>;

export const ALBUM_FORM_STEPS = [
  { id: 1, label: "Informações" },
  { id: 2, label: "Fotos" },
  { id: 3, label: "Capa" },
] as const;

export type AlbumFormStep = (typeof ALBUM_FORM_STEPS)[number]["id"];
