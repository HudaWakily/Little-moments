import {
  BRAND_LOGO_ASSET_PATH,
  BRAND_NAME,
  THEME_COVER_BACK_FILE,
  type BackCoverBrandOverlay,
  type BackCoverPage,
  type Theme,
} from "@/src/lib/album-engine/types";

const BACK_COVER_LOGO_PLACEMENT = {
  x: 35,
  y: 72,
  width: 30,
} as const;

const BACK_COVER_BRAND_NAME_PLACEMENT = {
  x: 10,
  y: 88,
  width: 80,
} as const;

function buildThemeAssetPath(themeBasePath: string, assetFileName: string): string {
  return `${themeBasePath}/${assetFileName}`;
}

function buildBrandOverlay(theme: Theme): BackCoverBrandOverlay | null {
  const { showLogo, showBrandName } = theme.pagesLayout.backCover;

  if (!showLogo && !showBrandName) {
    return null;
  }

  const overlay: BackCoverBrandOverlay = {};

  if (showLogo) {
    overlay.logo = {
      assetPath: BRAND_LOGO_ASSET_PATH,
      ...BACK_COVER_LOGO_PLACEMENT,
    };
  }

  if (showBrandName) {
    overlay.brandName = {
      text: BRAND_NAME,
      color: theme.colors.textColor,
      ...BACK_COVER_BRAND_NAME_PLACEMENT,
    };
  }

  return overlay;
}

export function buildBackCover(theme: Theme): BackCoverPage {
  return {
    type: "back",
    backgroundAssetPath: buildThemeAssetPath(
      theme.basePath,
      THEME_COVER_BACK_FILE,
    ),
    brandOverlay: buildBrandOverlay(theme),
  };
}
