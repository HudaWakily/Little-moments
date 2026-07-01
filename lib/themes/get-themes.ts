import fs from "fs";
import path from "path";
import type { Theme } from "@/types";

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
  const coverPath = path.join(themePath, "cover-front.png");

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

  const coverUrl = fs.existsSync(coverPath)
    ? `/themes/${id}/cover-front.png`
    : null;

  return { id, name, description, coverUrl, emoji, defaultTitle };
}

function getThemeIds(themesDir: string): string[] {
  if (!fs.existsSync(themesDir)) {
    return [];
  }

  return fs
    .readdirSync(themesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) =>
      fs.existsSync(path.join(themesDir, entry.name, "theme.json")),
    )
    .map((entry) => entry.name);
}

export function getThemes(): Theme[] {
  const themesDir = path.join(process.cwd(), "public", "themes");

  return getThemeIds(themesDir)
    .map((id) => parseThemeFolder(themesDir, id))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

export function getThemeById(id: string): Theme | null {
  const themesDir = path.join(process.cwd(), "public", "themes");
  const themePath = path.join(themesDir, id);
  const jsonPath = path.join(themePath, "theme.json");

  if (!fs.existsSync(jsonPath)) {
    return null;
  }

  return parseThemeFolder(themesDir, id);
}
