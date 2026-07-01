import Image from "next/image";
import { Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Theme } from "@/types";

interface ThemeCardProps {
  theme: Theme;
}

export function ThemeCard({ theme }: ThemeCardProps) {
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border/80 bg-brand-surface shadow-sm shadow-brand-border/50 transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-md hover:shadow-brand-primary/10"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-brand-secondary/30 via-brand-primary/20 to-brand-accent/30">
        {theme.coverUrl ? (
          <Image
            src={theme.coverUrl}
            alt={`Capa do tema ${theme.name}`}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-brand-primary/70">
            <Palette
              className="h-12 w-12 animate-float"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="font-display text-lg font-bold text-brand-text/60">
              {theme.name}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-brand-text">
          {theme.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">
          {theme.description}
        </p>

        <Button asChild href={`/album/create?theme=${theme.id}`} className="mt-6 w-full">
          Selecionar
        </Button>
      </div>
    </article>
  );
}
