/**
 * Seguradoras parceiras exibidas no Método Savá (mesma lista do site antigo,
 * sem Itaú e BB Seguros, a pedido da Savá).
 * Logos em public/images/seguradoras/marcas: versões brancas com fundo
 * transparente (a grade fica em fundo escuro), geradas a partir dos originais em
 * Sava/imagens-originais/seguradoras/logos. Sem `logo`, o nome aparece em texto.
 */
/** `ratio` = largura/altura da logo, usado para equilibrar o tamanho visual na grade. */
export type Insurer = { name: string; logo?: string; ratio?: number };

export const insurers: Insurer[] = [
  { name: "Porto Seguro", logo: "/images/seguradoras/marcas/porto-seguro.webp", ratio: 4.38 },
  { name: "Allianz", logo: "/images/seguradoras/marcas/allianz.webp", ratio: 4.03 },
  { name: "Tokio Marine", logo: "/images/seguradoras/marcas/tokio-marine.webp", ratio: 4.27 },
  { name: "Mapfre", logo: "/images/seguradoras/marcas/mapfre.webp", ratio: 6.60 },
  { name: "Bradesco Seguros", logo: "/images/seguradoras/marcas/bradesco-seguros.webp", ratio: 6.27 },
  { name: "SulAmérica", logo: "/images/seguradoras/marcas/sulamerica.webp", ratio: 3.93 },
  { name: "Zurich", logo: "/images/seguradoras/marcas/zurich.webp", ratio: 4.32 },
  { name: "HDI Seguros", logo: "/images/seguradoras/marcas/hdi.webp", ratio: 1.61 },
  { name: "Liberty Seguros", logo: "/images/seguradoras/marcas/liberty.webp", ratio: 4.38 },
  { name: "Sompo", logo: "/images/seguradoras/marcas/sompo.webp", ratio: 3.46 },
  { name: "AIG", logo: "/images/seguradoras/marcas/aig.webp", ratio: 1.99 },
  { name: "Prudential", logo: "/images/seguradoras/marcas/prudential.webp", ratio: 1.28 },
  { name: "Azul Seguros", logo: "/images/seguradoras/marcas/azul.webp", ratio: 1.64 },
  { name: "Suhai Seguradora", logo: "/images/seguradoras/marcas/suhai.webp", ratio: 2.50 },
  { name: "Pottencial" },
  { name: "Junto Seguros", logo: "/images/seguradoras/marcas/junto.webp", ratio: 2.29 },
  { name: "Akad Seguros", logo: "/images/seguradoras/marcas/akad.webp", ratio: 2.58 },
  { name: "Fator Seguradora", logo: "/images/seguradoras/marcas/fator.webp", ratio: 4.29 },
  { name: "Capemisa", logo: "/images/seguradoras/marcas/capemisa.webp", ratio: 4.47 },
  { name: "Amil", logo: "/images/seguradoras/marcas/amil.webp", ratio: 2.81 },
  { name: "Bradesco Saúde" },
  { name: "Omint", logo: "/images/seguradoras/marcas/omint.webp", ratio: 3.66 },
  { name: "Assim Saúde", logo: "/images/seguradoras/marcas/assim.webp", ratio: 8.12 },
];
