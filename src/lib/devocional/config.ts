/**
 * Marca e venda. É aqui que se troca o nome do app.
 * Preço e links ficam nas variáveis de ambiente (veja docs/devocional.md).
 */
export const marca = {
  nome: "Bom Dia com Fé",
  assinatura: "Um encontro com Deus todos os dias",
  preco: process.env.NEXT_PUBLIC_DEVOCIONAL_PRECO ?? "",
  /** Link do checkout (Hotmart, Kiwify, Mercado Pago...). */
  checkout: process.env.NEXT_PUBLIC_DEVOCIONAL_CHECKOUT ?? "",
  /** Só números, com 55 e DDD. Ex.: 5511999998888 */
  whatsapp: (process.env.NEXT_PUBLIC_DEVOCIONAL_WHATSAPP ?? "").replace(/\D/g, ""),
};

export const linkWhatsapp = (texto: string, numero = "") =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
