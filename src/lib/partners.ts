/**
 * Sócios da Savá. Fonte única para os cards da home e o banner final.
 *
 * [A CONFIRMAR] com o cliente: função, área e texto de apresentação.
 * Originais das fotos em Sava/imagens-originais/socios.
 */
export type Partner = {
  slug: string;
  name: string;
  firstName: string;
  role: string;
  area: string;
  bio: string;
  photo: string;
  /** Enquadramento da foto (object-position), para manter o rosto no card. */
  focus: string;
};

export const partners: Partner[] = [
  {
    slug: "vitor-escocard",
    name: "Vitor Escocard",
    firstName: "Vitor",
    role: "Sócio-fundador",
    area: "Seguros empresariais",
    bio: "Conduz o relacionamento com grandes contas, do diagnóstico das apólices à negociação com as seguradoras.",
    photo: "/images/socio-vitor-escocard.webp",
    focus: "50% 25%",
  },
  {
    slug: "lucas-borges",
    name: "Lucas Borges",
    firstName: "Lucas",
    role: "Sócio-fundador",
    area: "Consórcio",
    bio: "Estrutura cartas de consórcio para frota, imóveis e expansão, sempre alinhadas ao caixa da empresa.",
    photo: "/images/socio-lucas-borges.webp",
    focus: "50% 30%",
  },
  {
    slug: "felipe-lomeu",
    name: "Felipe Lomeu",
    firstName: "Felipe",
    role: "Sócio-fundador",
    area: "Benefícios e pessoas",
    bio: "Cuida de vida em grupo, saúde e da proteção pessoal de sócios e executivos dos clientes.",
    photo: "/images/socio-felipe-lomeu.webp",
    focus: "50% 25%",
  },
];
