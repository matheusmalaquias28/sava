/**
 * Clientes atendidos pela Savá.
 * Logos oficiais em /public/clientes (SVG ou PNG transparente, recortados).
 * No site são exibidas em versão monocromática para manter a grade uniforme.
 * Sem indicação dos seguros contratados por cada cliente (decisão da Savá).
 */
export type Client = {
  name: string;
  logo?: string;
  /** Ajuste óptico para logos muito largas ou muito compactas */
  logoScale?: number;
};

export const clients: Client[] = [
  {
    name: "COMLOG",
    logo: "/clientes/comlog.png",
  },
  {
    name: "Wine",
    logo: "/clientes/wine.svg",
  },
  {
    name: "BR Samor",
    logo: "/clientes/br-samor.png",
    logoScale: 1.3,
  },
  {
    name: "Enjoy Work",
    logo: "/clientes/enjoy-work.png",
  },
  {
    name: "XCoop",
    logo: "/clientes/xcoop.svg",
  },
  {
    name: "I9 Engenharia",
    logo: "/clientes/i9-engenharia.png",
  },
  {
    name: "Fioforte",
    logo: "/clientes/fioforte.svg",
  },
  {
    name: "Tegrus",
    logo: "/clientes/tegrus.png",
  },
  {
    name: "AYKO",
    logo: "/clientes/ayko.png",
  },
];
