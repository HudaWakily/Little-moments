import { Camera, Heart, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-secondary/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-primary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-accent/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[22%] hidden text-brand-accent-coral/60 lg:block"
      >
        <Heart className="h-8 w-8 animate-float fill-brand-accent-coral/30" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[30%] hidden text-brand-accent/70 lg:block"
      >
        <Sparkles className="h-7 w-7 animate-float-delayed" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[28%] right-[18%] hidden text-brand-secondary/60 lg:block"
      >
        <Camera className="h-9 w-9 animate-float" />
      </div>

      <Container className="relative">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-flex items-center rounded-full bg-brand-accent/30 px-4 py-1.5 text-sm font-semibold text-brand-text">
            Álbum de Memórias para famílias
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-brand-text sm:text-5xl lg:text-6xl">
            Transforme suas fotos em um lindo{" "}
            <span className="text-brand-primary">Álbum de Memórias</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-brand-muted sm:text-xl">
            Envie fotos, escolha um tema encantador e gere um PDF em alta
            qualidade — pronto para impressão no formato A5 e guardar para
            sempre.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild href="/themes" size="lg">
              Criar Meu Álbum
            </Button>
            <Button asChild href="#recursos" variant="outline" size="lg">
              Conhecer recursos
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
