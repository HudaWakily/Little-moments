export const SITE = {
  name: "Little Moments",
  description:
    "Transforme suas fotos em um lindo Álbum de Memórias e gere PDFs prontos para impressão.",
  locale: "pt-BR",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const NAV_LINKS = [
  { label: "Recursos", href: "#recursos" },
  { label: "Como funciona", href: "#como-funciona" },
] as const;

export const FEATURES = [
  {
    title: "Envie suas fotos",
    description:
      "Carregue as fotos mais especiais da sua família de forma simples e segura.",
    icon: "upload" as const,
  },
  {
    title: "Escolha um tema",
    description:
      "Selecione entre temas encantadores pensados para cada fase da infância.",
    icon: "palette" as const,
  },
  {
    title: "PDF para impressão",
    description:
      "Gere um Álbum de Memórias em alta qualidade, no formato A5, pronto para imprimir e guardar para sempre.",
    icon: "document" as const,
  },
] as const;
