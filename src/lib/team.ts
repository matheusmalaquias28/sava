import { lines, siteMessage, type Line } from "./site";
import { getSolution, type CategoryId } from "./solutions";

/**
 * Responsáveis pelo atendimento de cada ramo. São eles que aparecem nas áreas
 * de contato (home, páginas de solução, menu e /contato). Os sócios ficam só
 * na seção institucional (ver partners.ts).
 *
 * Ordem de exibição pedida pela Savá: Borges, Valentim, Gabriel.
 * Cada um tem o seu WhatsApp (linhas em site.ts). Sem ramo definido, o contato
 * padrão é o Lucas Valentim (Seguros).
 */
export type Attendant = {
  slug: string;
  name: string;
  firstName: string;
  /** Nome do ramo, como aparece nos cards */
  branch: string;
  /** Resumo do que o ramo cobre */
  scope: string;
  categories: CategoryId[];
  /** Serviço citado na mensagem padrão do WhatsApp */
  service: string;
  line: Line;
  photo: string;
  /** Enquadramento da foto (object-position) */
  focus?: string;
};

/** Responsável usado quando a página não tem um ramo definido. */
const DEFAULT_ATTENDANT = "lucas-valentim";

export const team: Attendant[] = [
  {
    slug: "lucas-borges",
    name: "Lucas Borges",
    firstName: "Borges",
    branch: "Benefícios",
    scope: "Vida em grupo, saúde e odonto e a proteção de sócios e executivos.",
    categories: ["pessoas"],
    service: "benefícios para a minha equipe",
    line: "beneficios",
    photo: "/images/socio-lucas-borges.webp",
    focus: "50% 28%",
  },
  {
    slug: "lucas-valentim",
    name: "Lucas Valentim",
    firstName: "Lucas",
    branch: "Seguros empresariais",
    scope: "Patrimônio, frota, transporte, cyber, D&O, responsabilidade civil e garantia.",
    categories: ["patrimonio", "riscos"],
    service: "seguros para a minha empresa",
    line: "seguros",
    photo: "/images/consultor-seguros.webp",
  },
  {
    slug: "gabriel",
    name: "Gabriel",
    firstName: "Gabriel",
    branch: "Consórcio",
    scope: "Cartas para imóveis, frota e expansão, com estratégia de lances.",
    categories: ["crescimento"],
    service: "consórcio",
    line: "consorcio",
    photo: "/images/consultor-consorcio.webp",
  },
];

/** Responsável pelo ramo de uma solução (cai em Seguros quando não há slug). */
export function attendantFor(slug?: string | null): Attendant {
  const category = slug ? getSolution(slug)?.category : undefined;
  return team.find((a) => category && a.categories.includes(category)) ?? team.find((a) => a.slug === DEFAULT_ATTENDANT)!;
}

/** WhatsApp direto do responsável, com mensagem do serviço de interesse. */
export function attendantWhatsapp(a: Attendant, service?: string) {
  const l = lines[a.line];
  const text = siteMessage(service ?? a.service).replace("Olá!", `Olá, ${a.firstName}!`);
  return `https://wa.me/${l.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function attendantPhone(a: Attendant) {
  const l = lines[a.line];
  return { display: l.display, tel: l.tel };
}

/** Atalho para páginas de solução: responsável + link já com o nome da solução. */
export function contactForSolution(slug: string) {
  const a = attendantFor(slug);
  const s = getSolution(slug);
  return { attendant: a, whatsapp: attendantWhatsapp(a, s?.title) };
}
