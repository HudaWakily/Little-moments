export { createAlbum, mapCreateAlbumInput } from "@/src/lib/albums/createAlbum";
export { getAlbum } from "@/src/lib/albums/getAlbum";
export { mapUpdateAlbumInput, updateAlbum } from "@/src/lib/albums/updateAlbum";

export type {
  Album,
  AlbumInsert,
  AlbumServiceResult,
  AlbumUpdate,
  CreateAlbumInput,
  CreatedAlbum,
  UpdateAlbumInput,
} from "@/src/lib/albums/types";

export { ALBUM_DRAFT_STATUS } from "@/src/lib/albums/types";
