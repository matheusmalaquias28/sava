/**
 * Seguradoras parceiras exibidas no Método Savá (mesma lista do site antigo,
 * sem Itaú e BB Seguros, a pedido da Savá).
 * Sem `logo`, o nome aparece como marca tipográfica. Para usar logos, informe
 * um arquivo branco com fundo transparente (a grade fica em fundo escuro).
 */
export type Insurer = { name: string; logo?: string };

export const insurers: Insurer[] = [
  { name: "Porto Seguro" },
  { name: "Allianz" },
  { name: "Tokio Marine" },
  { name: "Mapfre" },
  { name: "Bradesco Seguros" },
  { name: "SulAmérica" },
  { name: "Zurich" },
  { name: "HDI Seguros" },
  { name: "Liberty Seguros" },
  { name: "Sompo" },
  { name: "AIG" },
  { name: "Prudential" },
  { name: "Azul Seguros" },
  { name: "Suhai Seguradora" },
  { name: "Pottencial" },
  { name: "Junto Seguros" },
  { name: "Akad Seguros" },
  { name: "Fator Seguradora" },
  { name: "Capemisa" },
  { name: "Amil" },
  { name: "Bradesco Saúde" },
  { name: "Omint" },
  { name: "Assim Saúde" },
];
