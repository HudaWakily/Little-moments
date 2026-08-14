"use client";

import { createContext, useContext } from "react";

export type AlbumRenderVariant = "preview" | "export";

interface AlbumRenderContextValue {
  variant: AlbumRenderVariant;
}

const AlbumRenderContext = createContext<AlbumRenderContextValue>({
  variant: "preview",
});

interface AlbumRenderProviderProps {
  variant?: AlbumRenderVariant;
  children: React.ReactNode;
}

export function AlbumRenderProvider({
  variant = "preview",
  children,
}: AlbumRenderProviderProps) {
  return (
    <AlbumRenderContext.Provider value={{ variant }}>
      {children}
    </AlbumRenderContext.Provider>
  );
}

export function useAlbumRenderVariant(): AlbumRenderContextValue {
  return useContext(AlbumRenderContext);
}
