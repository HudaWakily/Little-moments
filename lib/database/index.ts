export {
  DatabaseError,
  failDbResult,
  getDatabaseErrorMessage,
  handleDatabaseError,
  isPostgrestError,
  okDbResult,
  toDbResult,
  type DbResult,
} from "@/lib/database/errors";

export {
  getAlbumCoverPath,
  getAlbumImagePublicUrl,
  getAlbumImageStorageUrl,
  getAlbumPhotoPath,
  getAlbumStorageFolder,
  ALBUM_STORAGE_FILES,
} from "@/lib/database/storage-paths";

export {
  createAlbum,
  deleteAlbum,
  getAlbumById,
  getAlbumWithPhotos,
  listAlbums,
  listAlbumsByTheme,
  updateAlbum,
} from "@/lib/database/albums";

export {
  createAlbumPhoto,
  createAlbumPhotos,
  deleteAlbumPhoto,
  getAlbumPhotoById,
  getAlbumPhotos,
  reorderAlbumPhotos,
  setAlbumCoverPhoto,
  updateAlbumPhoto,
  type PhotoOrderUpdate,
} from "@/lib/database/album-photos";

export {
  createTheme,
  deleteTheme,
  getThemeById,
  getThemes,
  updateTheme,
} from "@/lib/database/themes";
