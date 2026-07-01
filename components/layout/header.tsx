import Link from "next/link";
import { Heart } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/constants/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 shadow-sm shadow-brand-border/40 backdrop-blur-md">
      <Container as="div" className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-brand-text"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-accent-coral/40 text-brand-primary">
            <Heart className="h-4 w-4 fill-brand-accent-coral text-brand-accent-coral" aria-hidden="true" />
          </span>
          {SITE.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-muted transition-colors duration-300 hover:text-brand-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button asChild href="/themes" size="sm" className="hidden sm:inline-flex">
          Criar Meu Álbum
        </Button>
      </Container>
    </header>
  );
}
