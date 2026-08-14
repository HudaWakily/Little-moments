import { buildBackCover } from "@/src/lib/album-engine/backCover";
import { buildFrontCover } from "@/src/lib/album-engine/cover";
import { buildInformationPage } from "@/src/lib/album-engine/information";
import { buildPhotoPages } from "@/src/lib/album-engine/pages";
import {
  AlbumEngineError,
  type AlbumInput,
  type AlbumMetadata,
  type AlbumRenderModel,
  type BuildAlbumRenderModelInput,
  type RenderPage,
  type Theme,
} from "@/src/lib/album-engine/types";

function buildMetadata(album: AlbumInput, theme: Theme): AlbumMetadata {
  return {
    albumId: album.id ?? null,
    themeId: theme.id,
    albumTitle: album.albumTitle.trim() || theme.defaultTitle,
    childName: album.childName.trim(),
    birthDate: album.birthDate,
    birthPlace: album.birthPlace,
    motherName: album.motherName,
    currentAge: album.currentAge,
  };
}

export function flattenRenderPages(model: AlbumRenderModel): RenderPage[] {
  const pages: RenderPage[] = [
    { kind: "cover", pageIndex: 0, data: model.frontCover },
  ];

  let pageIndex = 1;

  if (model.informationPage) {
    pages.push({
      kind: "info",
      pageIndex,
      data: model.informationPage,
    });
    pageIndex += 1;
  }

  model.photoPages.forEach((photoPage) => {
    pages.push({
      kind: "photo",
      pageIndex,
      data: photoPage,
    });
    pageIndex += 1;
  });

  pages.push({
    kind: "back",
    pageIndex,
    data: model.backCover,
  });

  return pages;
}

export function buildAlbumRenderModel(
  input: BuildAlbumRenderModelInput,
): AlbumRenderModel {
  const { album, theme, photos } = input;

  if (!album.childName.trim()) {
    throw new AlbumEngineError("O nome da criança é obrigatório.");
  }

  if (photos.length === 0) {
    throw new AlbumEngineError("O álbum precisa de pelo menos uma foto.");
  }

  const frontCover = buildFrontCover(album, theme, photos);
  const informationPage = buildInformationPage(album, theme);
  const photoPages = buildPhotoPages(album, theme, photos);
  const backCover = buildBackCover(theme);
  const metadata = buildMetadata(album, theme);

  const model: AlbumRenderModel = {
    metadata,
    theme,
    frontCover,
    informationPage,
    photoPages,
    backCover,
    pages: [],
    pageCount: 0,
    generatedAt: new Date().toISOString(),
  };

  model.pages = flattenRenderPages(model);
  model.pageCount = model.pages.length;

  return model;
}
