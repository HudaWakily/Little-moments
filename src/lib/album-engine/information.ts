import {
  INFO_PAGE_BACKGROUND,
  INFO_PAGE_FIELDS,
  INFO_PAGE_LABELS,
  type AlbumInput,
  type InfoPageField,
  type InformationPage,
  type Theme,
} from "@/src/lib/album-engine/types";

function hasValue(value: string | null | undefined): value is string {
  return Boolean(value && value.trim() !== "");
}

function normalizeOptionalText(value: string | null | undefined): string | null {
  if (!hasValue(value)) {
    return null;
  }

  return value.trim();
}

const FIELD_RESOLVERS: Record<
  InfoPageField,
  (album: AlbumInput) => string | null
> = {
  childName: (album) => album.childName.trim(),
  birthDate: (album) => normalizeOptionalText(album.birthDate),
  birthPlace: (album) => normalizeOptionalText(album.birthPlace),
  currentAge: (album) => normalizeOptionalText(album.currentAge),
  motherName: (album) => normalizeOptionalText(album.motherName),
};

export function buildInformationPage(
  album: AlbumInput,
  theme: Theme,
): InformationPage | null {
  const pageLayout = theme.pagesLayout.infoPage;

  if (!pageLayout.enabled) {
    return null;
  }

  const fields: InformationPage["fields"] = {};

  for (const fieldKey of pageLayout.fields) {
    const value = FIELD_RESOLVERS[fieldKey](album);

    if (!hasValue(value)) {
      continue;
    }

    fields[fieldKey] = {
      label: INFO_PAGE_LABELS[fieldKey],
      value,
    };
  }

  if (Object.keys(fields).length === 0) {
    return null;
  }

  return {
    type: "info",
    layout: {
      backgroundColor: INFO_PAGE_BACKGROUND,
      textColor: theme.colors.textColor,
      labelColor: theme.colors.labelColor,
      fields: pageLayout.fields.filter((fieldKey) => fields[fieldKey] !== undefined),
    },
    fields,
  };
}

export { INFO_PAGE_FIELDS };
