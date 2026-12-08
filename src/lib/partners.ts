/**
 * Sócios da Savá. Fonte única para os cards da home e o banner final.
 *
 * Cards mostram só função e nome (sem texto de apresentação, a pedido do cliente).
 * Originais das fotos em Sava/imagens-originais/socios.
 */
export type Partner = {
  slug: string;
  name: string;
  firstName: string;
  role: string;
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
    photo: "/images/socio-vitor-escocard.webp",
    focus: "50% 25%",
  },
  {
    slug: "lucas-borges",
    name: "Lucas Borges",
    firstName: "Lucas",
    role: "Sócio-fundador",
    photo: "/images/socio-lucas-borges.webp",
    focus: "50% 30%",
  },
  {
    slug: "felipe-lomeu",
    name: "Felipe Lomeu",
    firstName: "Felipe",
    role: "Sócio",
    photo: "/images/socio-felipe-lomeu.webp",
    focus: "50% 25%",
  },
  {
    slug: "wander-miranda",
    name: "Wander Miranda",
    firstName: "Wander",
    role: "Sócio",
    photo: "/images/socio-wander-miranda.webp",
    focus: "50% 22%",
  },
];
