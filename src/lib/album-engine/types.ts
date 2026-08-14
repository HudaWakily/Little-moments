import { z } from "zod";

export const ALBUM_FORMAT = "A5" as const;
export const ALBUM_ORIENTATION = "portrait" as const;

export const THEME_COVER_FRONT_FILE = "cover-front.png" as const;
export const THEME_COVER_BACK_FILE = "cover-back.png" as const;
export const BRAND_LOGO_ASSET_PATH = "/brand/logo.svg" as const;
export const BRAND_NAME = "Little Moments" as const;
export const THEME_PREVIEW_FILE = "preview.png" as const;
export const THEME_STICKERS_FOLDER = "stickers" as const;
export const THEME_LAYOUTS_DIR = "layouts" as const;
export const THEME_COVER_LAYOUT_FILE = "cover.json" as const;
export const THEME_PAGES_LAYOUT_FILE = "pages.json" as const;

export const INFO_PAGE_BACKGROUND = "#FFFFFF" as const;
export const PHOTO_PAGE_BACKGROUND = "#FFFFFF" as const;

export const INFO_PAGE_FIELDS = [
  "childName",
  "birthDate",
  "birthPlace",
  "currentAge",
  "motherName",
] as const;

export type InfoPageField = (typeof INFO_PAGE_FIELDS)[number];

export const INFO_PAGE_LABELS: Record<InfoPageField, string> = {
  childName: "Nome",
  birthDate: "Data de nascimento",
  birthPlace: "Local de nascimento",
  currentAge: "Idade atual",
  motherName: "Nome da mãe",
};

export const photoFrameShapeSchema = z.enum([
  "circle",
  "rounded-rectangle",
  "leaf",
  "oval",
  "arch",
]);

export type PhotoFrameShape = z.infer<typeof photoFrameShapeSchema>;

export const photoFrameSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  width: z.number().min(0).max(100),
  height: z.number().min(0).max(100),
  shape: photoFrameShapeSchema.default("rounded-rectangle"),
  borderRadius: z.number().min(0).max(50).optional(),
});

export const childNamePlacementSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  width: z.number().min(0).max(100),
  color: z.string().default("#4A4A4A"),
});

export const coverLayoutJsonSchema = z.object({
  photoFrame: photoFrameSchema,
  childName: childNamePlacementSchema,
});

export const infoPageLayoutSchema = z.object({
  enabled: z.boolean().default(true),
  fields: z.array(z.enum(INFO_PAGE_FIELDS)).default([...INFO_PAGE_FIELDS]),
});

export const photoPagesLayoutSchema = z.object({
  photosPerPage: z.number().int().min(1).max(6).default(3),
  margin: z.number().min(4).max(20).default(10),
  gap: z.number().min(0).max(10).default(2.5),
});

export const backCoverLayoutSchema = z.object({
  showLogo: z.boolean().default(false),
  showBrandName: z.boolean().default(false),
});

export const stickersLayoutSchema = z.object({
  enabled: z.boolean().default(true),
  slotsPerPage: z.number().int().min(0).max(10).default(6),
});

export const pagesLayoutJsonSchema = z.object({
  format: z.literal(ALBUM_FORMAT).default(ALBUM_FORMAT),
  orientation: z.literal(ALBUM_ORIENTATION).default(ALBUM_ORIENTATION),
  infoPage: infoPageLayoutSchema.default({
    enabled: true,
    fields: [...INFO_PAGE_FIELDS],
  }),
  photoPages: photoPagesLayoutSchema.default({
    photosPerPage: 3,
    margin: 10,
    gap: 2.5,
  }),
  backCover: backCoverLayoutSchema.default({
    showLogo: false,
    showBrandName: false,
  }),
  stickers: stickersLayoutSchema.default({
    enabled: true,
    slotsPerPage: 6,
  }),
});

export const themeColorsSchema = z.object({
  textColor: z.string().default("#4A4A4A"),
  labelColor: z.string().default("#74C69D"),
});

export const themeJsonSchema = z.object({
  name: z.string().min(1),
  description: z.string().default(""),
  emoji: z.string().optional(),
  defaultTitle: z.string().min(1),
  colors: themeColorsSchema.default({
    textColor: "#4A4A4A",
    labelColor: "#74C69D",
  }),
});

export type ThemeJson = z.infer<typeof themeJsonSchema>;
export type ThemeColors = z.infer<typeof themeColorsSchema>;
export type CoverLayoutJson = z.infer<typeof coverLayoutJsonSchema>;
export type PagesLayoutJson = z.infer<typeof pagesLayoutJsonSchema>;
export type InfoPageLayout = z.infer<typeof infoPageLayoutSchema>;
export type PhotoPagesLayout = z.infer<typeof photoPagesLayoutSchema>;
export type BackCoverLayout = z.infer<typeof backCoverLayoutSchema>;
export type StickersLayout = z.infer<typeof stickersLayoutSchema>;
export type PhotoFrame = z.infer<typeof photoFrameSchema>;
export type ChildNamePlacement = z.infer<typeof childNamePlacementSchema>;

export interface PhotoFramePresentation {
  borderRadius?: string;
  clipPath?: string;
}

export interface PhotoFrameRender extends PhotoFrame {
  presentation: PhotoFramePresentation;
}

export interface Theme extends ThemeJson {
  id: string;
  basePath: string;
  coverLayout: CoverLayoutJson;
  pagesLayout: PagesLayoutJson;
  stickerAssets: string[];
}

export interface AlbumPhoto {
  id: string;
  url: string;
  displayOrder: number;
  isCover?: boolean;
}

export interface AlbumInput {
  id?: string;
  themeId: string;
  albumTitle: string;
  childName: string;
  birthDate: string | null;
  birthPlace: string | null;
  motherName: string | null;
  currentAge: string | null;
  coverPhotoId: string | null;
}

export interface StickerPlacement {
  x: number;
  y: number;
  width: number;
  rotation: number;
  zIndex: number;
}

export interface Sticker {
  id: string;
  assetPath: string;
  placement: StickerPlacement;
}

export interface PhotoSlot {
  photo: AlbumPhoto | null;
  x: number;
  y: number;
  width: number;
  height: number;
  objectFit: "cover" | "contain";
}

export interface FrontCoverPage {
  type: "front";
  childName: string;
  coverPhoto: AlbumPhoto | null;
  backgroundAssetPath: string;
  photoFrame: PhotoFrameRender | null;
  childNamePlacement: ChildNamePlacement;
}

export interface InformationFieldValue {
  label: string;
  value: string;
}

export interface InformationPageLayout {
  backgroundColor: typeof INFO_PAGE_BACKGROUND;
  textColor: string;
  labelColor: string;
  fields: InfoPageField[];
}

export interface InformationPage {
  type: "info";
  layout: InformationPageLayout;
  fields: Partial<Record<InfoPageField, InformationFieldValue>>;
}

export interface PhotoPage {
  pageNumber: number;
  type: "photo";
  photos: AlbumPhoto[];
  photoSlots: PhotoSlot[];
  stickers: Sticker[];
  backgroundColor: typeof PHOTO_PAGE_BACKGROUND;
  pageMargin: number;
  gap: number;
}

export interface BackCoverBrandLogo {
  assetPath: string;
  x: number;
  y: number;
  width: number;
}

export interface BackCoverBrandName {
  text: string;
  x: number;
  y: number;
  width: number;
  color: string;
}

export interface BackCoverBrandOverlay {
  logo?: BackCoverBrandLogo;
  brandName?: BackCoverBrandName;
}

export interface BackCoverPage {
  type: "back";
  backgroundAssetPath: string;
  brandOverlay: BackCoverBrandOverlay | null;
}

export interface AlbumMetadata {
  albumId: string | null;
  themeId: string;
  albumTitle: string;
  childName: string;
  birthDate: string | null;
  birthPlace: string | null;
  motherName: string | null;
  currentAge: string | null;
}

export type RenderPageKind = "cover" | "info" | "photo" | "back";

export interface RenderPageCover {
  kind: "cover";
  pageIndex: number;
  data: FrontCoverPage;
}

export interface RenderPageInfo {
  kind: "info";
  pageIndex: number;
  data: InformationPage;
}

export interface RenderPagePhoto {
  kind: "photo";
  pageIndex: number;
  data: PhotoPage;
}

export interface RenderPageBack {
  kind: "back";
  pageIndex: number;
  data: BackCoverPage;
}

export type RenderPage =
  | RenderPageCover
  | RenderPageInfo
  | RenderPagePhoto
  | RenderPageBack;

export interface AlbumRenderModel {
  metadata: AlbumMetadata;
  theme: Theme;
  frontCover: FrontCoverPage;
  informationPage: InformationPage | null;
  photoPages: PhotoPage[];
  backCover: BackCoverPage;
  pages: RenderPage[];
  pageCount: number;
  generatedAt: string;
}

export interface BuildAlbumRenderModelInput {
  album: AlbumInput;
  theme: Theme;
  photos: AlbumPhoto[];
}

export class ThemeLoadError extends Error {
  constructor(
    message: string,
    readonly themeId: string,
  ) {
    super(message);
    this.name = "ThemeLoadError";
  }
}

export class AlbumEngineError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AlbumEngineError";
  }
}

/** @deprecated Use AlbumRenderModel */
export type Album = AlbumRenderModel;
/** @deprecated Use FrontCoverPage */
export type Cover = FrontCoverPage;
/** @deprecated Use InformationPage */
export type InfoPage = InformationPage;
/** @deprecated Use PhotoPage */
export type AlbumPage = PhotoPage;
/** @deprecated Use BackCoverPage */
export type BackCover = BackCoverPage;
/** @deprecated Use RenderPage */
export type PreviewPage = RenderPage;
/** @deprecated Use AlbumPhoto */
export type Photo = AlbumPhoto;
/** @deprecated Use AlbumInput */
export type BuildAlbumInput = AlbumInput & { photos: AlbumPhoto[] };
