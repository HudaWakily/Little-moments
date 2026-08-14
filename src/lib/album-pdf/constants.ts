export const PDF_DPI = 300 as const;

export const PREVIEW_PAGE_WIDTH_PX = 448;
export const PREVIEW_PAGE_HEIGHT_PX = Math.round(
  (PREVIEW_PAGE_WIDTH_PX * 210) / 148,
);

export const PDF_PAGE_WIDTH_PX = Math.round((148 / 25.4) * PDF_DPI);
export const PDF_PAGE_HEIGHT_PX = Math.round((210 / 25.4) * PDF_DPI);

export const PDF_RENDER_DEVICE_SCALE =
  PDF_PAGE_WIDTH_PX / PREVIEW_PAGE_WIDTH_PX;

export const A5_WIDTH_PT = (148 / 25.4) * 72;
export const A5_HEIGHT_PT = (210 / 25.4) * 72;

export const PDF_TEMP_TTL_MS = 15 * 60 * 1000;
