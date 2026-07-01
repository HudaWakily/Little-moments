import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/ui/fade-in";
import { FEATURES } from "@/lib/constants/site";
import { FEATURE_ICONS } from "@/lib/constants/icons";
import { cn } from "@/lib/utils";

const iconBackgrounds = [
  "bg-brand-primary/15 text-brand-primary",
  "bg-brand-secondary/20 text-brand-secondary-dark",
  "bg-brand-accent-coral/25 text-brand-accent-coral",
];

export function FeaturesSection() {
  return (
    <section id="recursos" className="bg-brand-surface/50 py-24 sm:py-28">
      <Container>
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2
            id="como-funciona"
            className="font-display text-3xl font-extrabold tracking-tight text-brand-text sm:text-4xl"
          >
            Como funciona
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-muted">
            Três passos simples para criar um Álbum de Memórias que você vai
            querer guardar para sempre.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.icon];

            return (
              <FadeIn key={feature.title} delay={index * 0.1}>
                <article
                  className={cn(
                    "group h-full rounded-3xl border border-brand-border/80 bg-brand-surface p-8",
                    "shadow-sm shadow-brand-border/50",
                    "transition-all duration-300 ease-out",
                    "hover:scale-[1.02] hover:shadow-md hover:shadow-brand-primary/10",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-2xl",
                        iconBackgrounds[index % iconBackgrounds.length],
                      )}
                    >
                      <Icon
                        className="h-7 w-7"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-display text-sm font-bold text-brand-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-brand-text">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-brand-muted">
                    {feature.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
