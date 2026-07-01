import { ThemeCard } from "@/components/themes/theme-card";
import { FadeIn } from "@/components/ui/fade-in";
import type { Theme } from "@/types";

interface ThemeGridProps {
  themes: Theme[];
}

export function ThemeGrid({ themes }: ThemeGridProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {themes.map((theme, index) => (
        <FadeIn key={theme.id} delay={index * 0.08}>
          <ThemeCard theme={theme} />
        </FadeIn>
      ))}
    </div>
  );
}
