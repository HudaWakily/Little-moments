"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface AlbumSessionState {
  albumId: string | null;
  coverPhotoId: string | null;
  isSaving: boolean;
  saveError: string | null;
  setAlbumId: (albumId: string) => void;
  setCoverPhotoId: (coverPhotoId: string | null) => void;
  clearAlbumSession: () => void;
  setIsSaving: (isSaving: boolean) => void;
  setSaveError: (error: string | null) => void;
}

const AlbumSessionContext = createContext<AlbumSessionState | null>(null);

interface AlbumSessionProviderProps {
  children: ReactNode;
}

export function AlbumSessionProvider({ children }: AlbumSessionProviderProps) {
  const [albumId, setAlbumIdState] = useState<string | null>(null);
  const [coverPhotoId, setCoverPhotoIdState] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const setAlbumId = useCallback((id: string) => {
    setAlbumIdState(id);
    setSaveError(null);
  }, []);

  const setCoverPhotoId = useCallback((id: string | null) => {
    setCoverPhotoIdState(id);
  }, []);

  const clearAlbumSession = useCallback(() => {
    setAlbumIdState(null);
    setCoverPhotoIdState(null);
    setIsSaving(false);
    setSaveError(null);
  }, []);

  const value = useMemo(
    () => ({
      albumId,
      coverPhotoId,
      isSaving,
      saveError,
      setAlbumId,
      setCoverPhotoId,
      clearAlbumSession,
      setIsSaving,
      setSaveError,
    }),
    [albumId, coverPhotoId, isSaving, saveError, setAlbumId, setCoverPhotoId, clearAlbumSession],
  );

  return (
    <AlbumSessionContext.Provider value={value}>
      {children}
    </AlbumSessionContext.Provider>
  );
}

export function useAlbumSession(): AlbumSessionState {
  const context = useContext(AlbumSessionContext);

  if (!context) {
    throw new Error("useAlbumSession must be used within AlbumSessionProvider.");
  }

  return context;
}
