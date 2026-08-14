import fs from "fs";
import path from "path";
import {
  coverLayoutJsonSchema,
  pagesLayoutJsonSchema,
  themeJsonSchema,
  THEME_COVER_LAYOUT_FILE,
  THEME_LAYOUTS_DIR,
  THEME_PAGES_LAYOUT_FILE,
  THEME_STICKERS_FOLDER,
  ThemeLoadError,
  type CoverLayoutJson,
  type PagesLayoutJson,
  type Theme,
} from "@/src/lib/album-engine/types";
import {
  discoverThemeIds,
  getThemeDirectoryPath,
  getThemeJsonPath,
  getThemesRootPath,
  getThemePreviewUrl,
  isRegisteredThemeFolder,
  themeExists,
} from "@/lib/themes/discover-themes";

export {
  discoverThemeIds,
  getThemeDirectoryPath,
  getThemeJsonPath,
  getThemesRootPath,
  getThemePreviewUrl,
  isRegisteredThemeFolder,
  themeExists,
};

function readJsonFile(filePath: string): unknown {
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function loadCoverLayout(themeId: string): CoverLayoutJson {
  const filePath = path.join(
    getThemeDirectoryPath(themeId),
    THEME_LAYOUTS_DIR,
    THEME_COVER_LAYOUT_FILE,
  );

  if (!fs.existsSync(filePath)) {
    throw new ThemeLoadError(
      `Arquivo layouts/${THEME_COVER_LAYOUT_FILE} não encontrado para o tema "${themeId}".`,
      themeId,
    );
  }

  let rawJson: unknown;

  try {
    rawJson = readJsonFile(filePath);
  } catch {
    throw new ThemeLoadError(
      `layouts/${THEME_COVER_LAYOUT_FILE} inválido para o tema "${themeId}".`,
      themeId,
    );
  }

  const parsed = coverLayoutJsonSchema.safeParse(rawJson);

  if (!parsed.success) {
    throw new ThemeLoadError(
      `layouts/${THEME_COVER_LAYOUT_FILE} inválido para o tema "${themeId}": ${parsed.error.issues[0]?.message ?? "erro desconhecido"}.`,
      themeId,
    );
  }

  return parsed.data;
}

function loadPagesLayout(themeId: string): PagesLayoutJson {
  const filePath = path.join(
    getThemeDirectoryPath(themeId),
    THEME_LAYOUTS_DIR,
    THEME_PAGES_LAYOUT_FILE,
  );

  if (!fs.existsSync(filePath)) {
    throw new ThemeLoadError(
      `Arquivo layouts/${THEME_PAGES_LAYOUT_FILE} não encontrado para o tema "${themeId}".`,
      themeId,
    );
  }

  let rawJson: unknown;

  try {
    rawJson = readJsonFile(filePath);
  } catch {
    throw new ThemeLoadError(
      `layouts/${THEME_PAGES_LAYOUT_FILE} inválido para o tema "${themeId}".`,
      themeId,
    );
  }

  const parsed = pagesLayoutJsonSchema.safeParse(rawJson);

  if (!parsed.success) {
    throw new ThemeLoadError(
      `layouts/${THEME_PAGES_LAYOUT_FILE} inválido para o tema "${themeId}": ${parsed.error.issues[0]?.message ?? "erro desconhecido"}.`,
      themeId,
    );
  }

  return parsed.data;
}

export function loadThemeStickerAssets(themeId: string): string[] {
  const stickersDir = path.join(
    getThemeDirectoryPath(themeId),
    THEME_STICKERS_FOLDER,
  );

  if (!fs.existsSync(stickersDir)) {
    return [];
  }

  return fs
    .readdirSync(stickersDir)
    .filter((file) => /\.(png|svg)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export function loadTheme(themeId: string): Theme {
  if (!isRegisteredThemeFolder(themeId)) {
    throw new ThemeLoadError(
      `Tema "${themeId}" não encontrado ou incompleto. Verifique theme.json, cover-front.png e cover-back.png em public/themes/${themeId}/.`,
      themeId,
    );
  }

  const themeJsonPath = getThemeJsonPath(themeId);
  let rawJson: unknown;

  try {
    rawJson = readJsonFile(themeJsonPath);
  } catch {
    throw new ThemeLoadError(
      `theme.json inválido para o tema "${themeId}".`,
      themeId,
    );
  }

  const parsed = themeJsonSchema.safeParse(rawJson);

  if (!parsed.success) {
    throw new ThemeLoadError(
      `Configuração do tema "${themeId}" é inválida: ${parsed.error.issues[0]?.message ?? "erro desconhecido"}.`,
      themeId,
    );
  }

  return {
    id: themeId,
    basePath: `/themes/${themeId}`,
    coverLayout: loadCoverLayout(themeId),
    pagesLayout: loadPagesLayout(themeId),
    stickerAssets: loadThemeStickerAssets(themeId),
    ...parsed.data,
  };
}

export function listAvailableThemeIds(): string[] {
  return discoverThemeIds();
}
