import {
  THEME_STICKERS_FOLDER,
  type Sticker,
  type StickerPlacement,
  type Theme,
} from "@/src/lib/album-engine/types";

interface CornerZone {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

function buildThemeAssetPath(themeBasePath: string, assetFileName: string): string {
  return `${themeBasePath}/${assetFileName}`;
}

function buildMarginStickerZones(pageMargin: number): CornerZone[] {
  const inset = Math.max(0.5, pageMargin - 1.5);
  const edgeStart = pageMargin + 2;
  const edgeEnd = 100 - pageMargin - 2;

  return [
    { xMin: 0.5, xMax: inset, yMin: 0.5, yMax: inset },
    { xMin: 100 - inset, xMax: 99.5, yMin: 0.5, yMax: inset },
    { xMin: 0.5, xMax: inset, yMin: 100 - inset, yMax: 99.5 },
    { xMin: 100 - inset, xMax: 99.5, yMin: 100 - inset, yMax: 99.5 },
    { xMin: edgeStart, xMax: edgeEnd, yMin: 0.5, yMax: inset },
    { xMin: edgeStart, xMax: edgeEnd, yMin: 100 - inset, yMax: 99.5 },
    { xMin: 0.5, xMax: inset, yMin: edgeStart, yMax: edgeEnd },
    { xMin: 100 - inset, xMax: 99.5, yMin: edgeStart, yMax: edgeEnd },
  ];
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function pickRandomPlacement(
  zone: CornerZone,
  pageMargin: number,
  random: () => number,
): StickerPlacement {
  const maxWidth = Math.max(6, pageMargin * 0.95);
  const minWidth = Math.max(5, pageMargin * 0.68);
  const width = minWidth + random() * (maxWidth - minWidth);
  const x = zone.xMin + random() * Math.max(0, zone.xMax - zone.xMin - width);
  const y = zone.yMin + random() * Math.max(0, zone.yMax - zone.yMin - width);
  const rotation = -12 + random() * 24;

  return {
    x,
    y,
    width,
    rotation,
    zIndex: 10,
  };
}

function shuffleZones(pageIndex: number, zones: CornerZone[]): CornerZone[] {
  const random = createSeededRandom(pageIndex * 7919 + 104729);
  const shuffled = [...zones];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function hashThemeSeed(themeId: string): number {
  let hash = 0;

  for (let index = 0; index < themeId.length; index += 1) {
    hash = (hash * 31 + themeId.charCodeAt(index)) >>> 0;
  }

  return hash;
}

export function buildStickersForPage(
  theme: Theme,
  pageIndex: number,
  pageMargin: number,
): Sticker[] {
  const stickerConfig = theme.pagesLayout.stickers;

  if (!stickerConfig.enabled || stickerConfig.slotsPerPage === 0) {
    return [];
  }

  const assets = theme.stickerAssets;

  if (assets.length === 0) {
    return [];
  }

  const stickerZones = buildMarginStickerZones(pageMargin);
  const count = Math.min(stickerConfig.slotsPerPage, stickerZones.length);
  const themeSeed = hashThemeSeed(theme.id);
  const random = createSeededRandom(pageIndex * 9973 + themeSeed + 12345);
  const zones = shuffleZones(pageIndex + themeSeed, stickerZones);

  return Array.from({ length: count }, (_, slotIndex) => {
    const assetFile = assets[Math.floor(random() * assets.length)];
    const placement = pickRandomPlacement(zones[slotIndex], pageMargin, random);

    return {
      id: `sticker-${pageIndex + 1}-${slotIndex + 1}`,
      assetPath: buildThemeAssetPath(
        theme.basePath,
        `${THEME_STICKERS_FOLDER}/${assetFile}`,
      ),
      placement,
    };
  });
}
