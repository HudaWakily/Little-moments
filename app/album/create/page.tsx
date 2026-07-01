import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AlbumCreateForm } from "@/components/album/album-create-form";
import { getThemeById } from "@/lib/themes/get-themes";

export const metadata: Metadata = {
  title: "Criar álbum",
  description: "Preencha as informações do seu Álbum de Memórias.",
};

interface AlbumCreatePageProps {
  searchParams: Promise<{ theme?: string }>;
}

export default async function AlbumCreatePage({ searchParams }: AlbumCreatePageProps) {
  const { theme: themeId } = await searchParams;

  if (!themeId) {
    redirect("/themes");
  }

  const theme = getThemeById(themeId);

  if (!theme) {
    redirect("/themes");
  }

  return (
    <div className="min-h-full bg-background">
      <AlbumCreateForm theme={theme} />
    </div>
  );
}
