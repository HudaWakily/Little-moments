import { Sparkles } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";

export function CtaSection() {
  return (
    <section id="comecar" className="py-24 sm:py-28">
      <Container>
        <FadeIn>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary/15 via-brand-secondary/20 to-brand-accent/25 px-8 py-14 text-center sm:px-14 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 text-brand-accent/40"
            >
              <Sparkles className="h-16 w-16 animate-float-delayed" />
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-brand-text sm:text-4xl">
              Pronto para guardar cada little moment?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-brand-muted">
              Comece a criar seu Álbum de Memórias hoje. Escolha um tema e dê
              o primeiro passo para guardar suas memórias para sempre.
            </p>

            <div className="mt-8">
              <Button asChild href="/themes" size="lg">
                Criar Meu Álbum
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
