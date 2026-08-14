import fs from "fs";
import path from "path";
import type { Theme } from "@/types";
import {
  discoverThemeIds,
  getThemeDirectoryPath,
  getThemePreviewUrl,
} from "@/lib/themes/discover-themes";

interface ThemeJson {
  name?: string;
  description?: string;
  emoji?: string;
  defaultTitle?: string;
}

function formatThemeId(id: string): string {
  return id.charAt(0).toUpperCase() + id.slice(1);
}

function parseThemeFolder(themesDir: string, id: string): Theme {
  const themePath = path.join(themesDir, id);
  const jsonPath = path.join(themePath, "theme.json");

  let name = formatThemeId(id);
  let description = `Álbum de Memórias com tema ${name}.`;
  let emoji = "✨";
  let defaultTitle = `Memórias de ${name}`;

  if (fs.existsSync(jsonPath)) {
    const json = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as ThemeJson;

    if (json.name) name = json.name;
    if (json.description) description = json.description;
    if (json.emoji) emoji = json.emoji;
    if (json.defaultTitle) defaultTitle = json.defaultTitle;
  }

  const coverUrl = getThemePreviewUrl(id);

  return { id, name, description, coverUrl, emoji, defaultTitle };
}

export function getThemes(): Theme[] {
  const themesDir = path.join(process.cwd(), "public", "themes");

  return discoverThemeIds()
    .map((id) => parseThemeFolder(themesDir, id))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

export function getThemeById(id: string): Theme | null {
  const themesDir = path.join(process.cwd(), "public", "themes");
  const themePath = getThemeDirectoryPath(id);
  const jsonPath = path.join(themePath, "theme.json");

  if (!fs.existsSync(jsonPath)) {
    return null;
  }

  if (!discoverThemeIds().includes(id)) {
    return null;
  }

  return parseThemeFolder(themesDir, id);
}
