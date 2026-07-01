import type { Theme } from "@/types";

interface SelectedThemeBannerProps {
  theme: Theme;
}

export function SelectedThemeBanner({ theme }: SelectedThemeBannerProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-brand-border/80 bg-brand-surface px-4 py-2 shadow-sm">
      <span className="text-sm text-brand-muted">Tema selecionado:</span>
      <span className="font-semibold text-brand-text">
        {theme.emoji} {theme.name}
      </span>
    </div>
  );
}
