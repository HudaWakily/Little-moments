import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ThemeGrid } from "@/components/themes/theme-grid";
import { FadeIn } from "@/components/ui/fade-in";
import { getThemes } from "@/lib/themes/get-themes";

export const metadata: Metadata = {
  title: "Escolha um tema",
  description: "Selecione um tema para o seu Álbum de Memórias.",
};

export default function ThemesPage() {
  const themes = getThemes();

  return (
    <div className="bg-background py-16 sm:py-24">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center rounded-full bg-brand-accent/30 px-4 py-1.5 text-sm font-semibold text-brand-text">
            Passo 1 de 3
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-brand-text sm:text-4xl lg:text-5xl">
            Escolha o tema do seu Álbum de Memórias
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-brand-muted">
            Cada tema foi pensado para transformar suas fotos em memórias
            especiais. Selecione o que mais combina com a sua família.
          </p>
        </FadeIn>

        {themes.length > 0 ? (
          <div className="mt-14">
            <ThemeGrid themes={themes} />
          </div>
        ) : (
          <FadeIn className="mt-14 text-center">
            <p className="text-brand-muted">
              Nenhum tema disponível no momento. Volte em breve!
            </p>
          </FadeIn>
        )}
      </Container>
    </div>
  );
}
