export {
  buildAlbumRenderModel,
  flattenRenderPages,
} from "@/src/lib/album-engine/engine";

export { buildBackCover } from "@/src/lib/album-engine/backCover";
export { buildFrontCover } from "@/src/lib/album-engine/cover";
export { buildInformationPage } from "@/src/lib/album-engine/information";
export { buildPhotoPages } from "@/src/lib/album-engine/pages";
export { buildStickersForPage } from "@/src/lib/album-engine/stickers";

export {
  discoverThemeIds,
  getThemeDirectoryPath,
  getThemeJsonPath,
  getThemesRootPath,
  getThemePreviewUrl,
  isRegisteredThemeFolder,
  listAvailableThemeIds,
  loadTheme,
  loadThemeStickerAssets,
  themeExists,
} from "@/src/lib/album-engine/loadTheme";

export {
  AlbumEngineError,
  ALBUM_FORMAT,
  ALBUM_ORIENTATION,
  BRAND_LOGO_ASSET_PATH,
  BRAND_NAME,
  PHOTO_PAGE_BACKGROUND,
  INFO_PAGE_BACKGROUND,
  INFO_PAGE_FIELDS,
  INFO_PAGE_LABELS,
  THEME_COVER_BACK_FILE,
  THEME_COVER_FRONT_FILE,
  THEME_COVER_LAYOUT_FILE,
  THEME_LAYOUTS_DIR,
  THEME_PAGES_LAYOUT_FILE,
  THEME_PREVIEW_FILE,
  THEME_STICKERS_FOLDER,
  ThemeLoadError,
  coverLayoutJsonSchema,
  pagesLayoutJsonSchema,
  themeJsonSchema,
  type AlbumInput,
  type AlbumMetadata,
  type AlbumPage,
  type AlbumPhoto,
  type AlbumRenderModel,
  type BackCover,
  type BackCoverBrandOverlay,
  type BackCoverPage,
  type BuildAlbumRenderModelInput,
  type ChildNamePlacement,
  type Cover,
  type CoverLayoutJson,
  type FrontCoverPage,
  type InfoPage,
  type InformationFieldValue,
  type InformationPage,
  type InformationPageLayout,
  type PagesLayoutJson,
  type Photo,
  type PhotoFrame,
  type PhotoFramePresentation,
  type PhotoFrameRender,
  type PhotoFrameShape,
  type PhotoPage,
  type PhotoPagesLayout,
  type PhotoSlot,
  type PreviewPage,
  type RenderPage,
  type RenderPageKind,
  type Sticker,
  type StickerPlacement,
  type StickersLayout,
  type Theme,
  type ThemeColors,
  type ThemeJson,
} from "@/src/lib/album-engine/types";

/** @deprecated Use buildAlbumRenderModel */
export { buildAlbumRenderModel as buildAlbum } from "@/src/lib/album-engine/engine";

/** @deprecated Use flattenRenderPages */
export { flattenRenderPages as getPreviewPages } from "@/src/lib/album-engine/engine";
