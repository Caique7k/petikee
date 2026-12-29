// Dados confirmados pelo proprietário durante a revisão em 29/12/2026.
export const petikeeConfig = {
  name: "Petikee Pet Shop",
  shortName: "Petikee",
  slogan: "O cuidado que aquece o coração do seu pet.",
  whatsapp: {
    number: "5517999715252",
    display: "(17) 99971-5252",
    confirmed: true,
  },
  instagram: {
    url: "https://www.instagram.com/petikeepetshop/",
    handle: "@petikeepetshop",
    confirmed: true,
  },
  address: {
    full: "Rua A entre a 13B e 14B do Tônico Garcia, nº 104, Guaíra-SP",
    confirmed: true,
  },
  categories: [
    { name: "Alimentação", note: "Para a rotina de cada dia" },
    { name: "Petiscos", note: "Pequenos momentos de carinho" },
    { name: "Higiene", note: "Cuidado em cada detalhe" },
    { name: "Acessórios", note: "Companhia para a rotina" },
    { name: "Brinquedos", note: "Diversão e movimento" },
  ],
} as const;

export type WhatsAppMessageKind = "products" | "general";

export function getWhatsAppUrl(kind: WhatsAppMessageKind = "general"): string | null {
  if (!petikeeConfig.whatsapp.confirmed) return null;

  const messages: Record<WhatsAppMessageKind, string> = {
    products: "Olá! Gostaria de consultar as opções de produtos disponíveis.",
    general: "Olá! Gostaria de falar com a Petikee Pet Shop.",
  };

  return `https://wa.me/${petikeeConfig.whatsapp.number}?text=${encodeURIComponent(messages[kind])}`;
}

export function getMapsSearchUrl(): string | null {
  if (!petikeeConfig.address.confirmed) return null;

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(petikeeConfig.address.full)}`;
}

export function getMapsEmbedUrl(): string | null {
  if (!petikeeConfig.address.confirmed) return null;

  return `https://www.google.com/maps?q=${encodeURIComponent(petikeeConfig.address.full)}&output=embed`;
}
