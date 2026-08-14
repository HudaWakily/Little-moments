import fs from "fs";
import path from "path";
import {
  THEME_COVER_BACK_FILE,
  THEME_COVER_FRONT_FILE,
  THEME_PREVIEW_FILE,
} from "@/src/lib/album-engine/types";

const THEMES_ROOT = path.join(process.cwd(), "public", "themes");

export function getThemesRootPath(): string {
  return THEMES_ROOT;
}

export function getThemeDirectoryPath(themeId: string): string {
  return path.join(THEMES_ROOT, themeId);
}

export function getThemeJsonPath(themeId: string): string {
  return path.join(getThemeDirectoryPath(themeId), "theme.json");
}

export function getThemeCoverFrontPath(themeId: string): string {
  return path.join(getThemeDirectoryPath(themeId), THEME_COVER_FRONT_FILE);
}

export function getThemeCoverBackPath(themeId: string): string {
  return path.join(getThemeDirectoryPath(themeId), THEME_COVER_BACK_FILE);
}

export function getThemePreviewPath(themeId: string): string {
  return path.join(getThemeDirectoryPath(themeId), THEME_PREVIEW_FILE);
}

export function isRegisteredThemeFolder(themeId: string): boolean {
  const themeDir = getThemeDirectoryPath(themeId);

  return (
    fs.existsSync(themeDir) &&
    fs.existsSync(getThemeJsonPath(themeId)) &&
    fs.existsSync(getThemeCoverFrontPath(themeId)) &&
    fs.existsSync(getThemeCoverBackPath(themeId))
  );
}

export function discoverThemeIds(): string[] {
  if (!fs.existsSync(THEMES_ROOT)) {
    return [];
  }

  return fs
    .readdirSync(THEMES_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter(isRegisteredThemeFolder)
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export function getThemePreviewUrl(themeId: string): string | null {
  if (fs.existsSync(getThemePreviewPath(themeId))) {
    return `/themes/${themeId}/${THEME_PREVIEW_FILE}`;
  }

  if (fs.existsSync(getThemeCoverFrontPath(themeId))) {
    return `/themes/${themeId}/${THEME_COVER_FRONT_FILE}`;
  }

  return null;
}

export function themeExists(themeId: string): boolean {
  return isRegisteredThemeFolder(themeId);
}
