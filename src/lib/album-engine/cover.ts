import {
  THEME_COVER_FRONT_FILE,
  type AlbumInput,
  type AlbumPhoto,
  type FrontCoverPage,
  type PhotoFrame,
  type PhotoFramePresentation,
  type PhotoFrameRender,
  type Theme,
} from "@/src/lib/album-engine/types";

function resolvePhotoFramePresentation(frame: PhotoFrame): PhotoFramePresentation {
  switch (frame.shape) {
    case "circle":
      return { borderRadius: "50%" };
    case "oval":
      return { borderRadius: "50%" };
    case "arch":
      return { borderRadius: "999px 999px 12px 12px" };
    case "leaf":
      return {
        clipPath:
          "polygon(50% 0%, 78% 12%, 100% 38%, 88% 72%, 50% 100%, 12% 72%, 0% 38%, 22% 12%)",
      };
    case "rounded-rectangle":
    default:
      return {
        borderRadius: `${frame.borderRadius ?? 12}px`,
      };
  }
}

function enrichPhotoFrame(frame: PhotoFrame): PhotoFrameRender {
  return {
    ...frame,
    presentation: resolvePhotoFramePresentation(frame),
  };
}

function buildThemeAssetPath(themeBasePath: string, assetFileName: string): string {
  return `${themeBasePath}/${assetFileName}`;
}

function resolveCoverPhoto(
  photos: AlbumPhoto[],
  coverPhotoId: string | null,
): AlbumPhoto | null {
  if (photos.length === 0) {
    return null;
  }

  if (coverPhotoId) {
    const selected = photos.find((photo) => photo.id === coverPhotoId);
    if (selected) {
      return selected;
    }
  }

  const markedCover = photos.find((photo) => photo.isCover);
  if (markedCover) {
    return markedCover;
  }

  return photos[0] ?? null;
}

export function buildFrontCover(
  album: AlbumInput,
  theme: Theme,
  photos: AlbumPhoto[],
): FrontCoverPage {
  const coverPhoto = resolveCoverPhoto(photos, album.coverPhotoId);
  const { photoFrame, childName } = theme.coverLayout;

  return {
    type: "front",
    childName: album.childName.trim(),
    coverPhoto,
    backgroundAssetPath: buildThemeAssetPath(
      theme.basePath,
      THEME_COVER_FRONT_FILE,
    ),
    photoFrame: coverPhoto ? enrichPhotoFrame(photoFrame) : null,
    childNamePlacement: {
      ...childName,
      color: theme.colors.textColor,
    },
  };
}
