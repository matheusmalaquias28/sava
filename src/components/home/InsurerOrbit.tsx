import Image from "next/image";
import { KnightSymbol } from "../KnightSymbol";

type Slot = { logo?: { src: string; alt: string }; size: number };
const L = (file: string, alt: string) => ({ src: `/images/seguradoras/${file}.webp`, alt });
/** Selos menores (public/images/seguradoras/selos), para dar volume à órbita. */
const S = (file: string, alt: string) => L(`selos/${file}`, alt);

// Anel externo: 5 seguradoras maiores alternadas com 5 selos menores (10 logos).
// Anel interno: só círculos cinzas, representando o restante do mercado (+40).
const outer: Slot[] = [
  { logo: L("porto", "Porto Seguro"), size: 44 },
  { logo: S("zurich", "Zurich"), size: 28 },
  { logo: L("bradesco-seguros", "Bradesco Seguros"), size: 44 },
  { logo: S("sulamerica", "SulAmérica"), size: 28 },
  { logo: L("tokio-marine", "Tokio Marine"), size: 44 },
  { logo: S("hdi", "HDI Seguros"), size: 28 },
  { logo: L("allianz", "Allianz"), size: 44 },
  { logo: S("sompo", "Sompo"), size: 28 },
  { logo: L("mapfre", "Mapfre"), size: 44 },
  { logo: S("azul", "Azul Seguros"), size: 28 },
];
const inner: Slot[] = [
  { size: 16 },
  { size: 12 },
  { size: 18 },
  { size: 10 },
  { size: 14 },
];

function Ring({ slots, r, dir }: { slots: Slot[]; r: number; dir: "cw" | "ccw" }) {
  return (
    <div className={`orbit-${dir} absolute inset-0`}>
      {slots.map((s, i) => {
        const a = (i / slots.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <div
            key={i}
            className="absolute"
            style={{ left: `calc(50% + ${Math.cos(a) * r}px)`, top: `calc(50% + ${Math.sin(a) * r}px)`, translate: "-50% -50%" }}
          >
            {s.logo ? (
              <span
                className="orbit-item block overflow-hidden rounded-full bg-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)] ring-2 ring-white/10"
                style={{ width: s.size, height: s.size }}
              >
                <Image src={s.logo.src} alt={s.logo.alt} width={s.size} height={s.size} sizes={`${s.size}px`} className="size-full" />
              </span>
            ) : (
              <span className="block rounded-full bg-white/15" style={{ width: s.size, height: s.size }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Seguradoras girando em órbita em volta da Savá (para fundo escuro). Pausa no hover. */
export function InsurerOrbit() {
  return (
    <div className="relative mx-auto size-[260px] shrink-0">
      <span className="absolute inset-[22px] rounded-full border border-dashed border-white/20" aria-hidden />
      <span className="absolute inset-[60px] rounded-full border border-dashed border-white/20" aria-hidden />
      <Ring slots={outer} r={108} dir="cw" />
      <Ring slots={inner} r={70} dir="ccw" />
      <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-copper shadow-[0_0_0_8px_rgba(191,128,85,0.18)]">
        <KnightSymbol className="h-8 w-auto" knightFill="#fff" crownFill="#fff" />
      </span>
    </div>
  );
}
