import Link from "next/link";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/ui/fade-in";
import { SITE } from "@/lib/constants/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border/60 bg-brand-surface">
      <Container as="div" className="py-14">
        <FadeIn>
          <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-display text-xl font-bold text-brand-text">
                {SITE.name}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-brand-muted">
                Álbuns de Memórias digitais para guardar os momentos mais especiais
                da sua família.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 text-sm text-brand-muted sm:items-end">
              <Link
                href="#recursos"
                className="transition-colors duration-300 hover:text-brand-primary"
              >
                Recursos
              </Link>
              <Link
                href="#como-funciona"
                className="transition-colors duration-300 hover:text-brand-primary"
              >
                Como funciona
              </Link>
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 border-t border-brand-border/60 pt-8 text-center text-sm text-brand-muted">
          <p>
            &copy; {currentYear} {SITE.name}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
