"use client";

import { ImagePlus, Sparkles } from "lucide-react";

export function PhotoEmptyState() {
  return (
    <div className="relative flex flex-col items-center overflow-hidden rounded-3xl border-2 border-dashed border-brand-border bg-gradient-to-br from-brand-accent/40 via-brand-surface to-brand-secondary/10 px-6 py-14 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-accent/30 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-brand-primary/15 blur-2xl"
      />

      <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-secondary/20 text-brand-secondary-dark shadow-sm">
        <ImagePlus className="h-10 w-10 animate-float" strokeWidth={1.5} aria-hidden="true" />
        <Sparkles
          className="absolute -right-2 -top-2 h-5 w-5 text-brand-accent animate-float-delayed"
          aria-hidden="true"
        />
      </div>

      <h3 className="relative mt-6 font-display text-xl font-bold text-brand-text">
        Nenhuma foto selecionada
      </h3>
      <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-brand-muted">
        Arraste suas fotos aqui ou clique para selecionar. Você pode adicionar
        até 30 imagens nos formatos JPG, PNG ou WEBP.
      </p>
    </div>
  );
}
