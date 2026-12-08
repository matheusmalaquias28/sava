import Image from "next/image";
import { insurers, type Insurer } from "@/lib/insurers";

/**
 * Tamanho de cada logo pela mesma área visual: logos largas ficam mais baixas e
 * logos compactas mais altas, com limites para nenhuma dominar a faixa.
 */
function logoBox(ratio: number) {
  const AREA = 3400;
  const MAX_W = 150;
  const MAX_H = 46;
  let h = Math.sqrt(AREA / ratio);
  let w = h * ratio;
  if (w > MAX_W) { w = MAX_W; h = w / ratio; }
  if (h > MAX_H) { h = MAX_H; w = h * ratio; }
  return { width: Math.round(w), height: Math.round(h) };
}

function Mark({ ins }: { ins: Insurer }) {
  return ins.logo ? (
    <Image src={ins.logo} alt={ins.name} {...logoBox(ins.ratio ?? 3)} sizes="160px" className="opacity-75 transition-opacity duration-500 hover:opacity-100" />
  ) : (
    <span className="whitespace-nowrap font-head text-[1.05rem] tracking-[-0.01em] text-white/75">{ins.name}</span>
  );
}

/** Uma faixa infinita: a lista é duplicada e desliza 50% (mesma animação dos clientes da home). */
function Row({ items, reverse }: { items: Insurer[]; reverse?: boolean }) {
  return (
    <div className="group/marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,black_12%,black_88%,transparent_100%)]">
      <ul
        className={`flex w-max animate-marquee items-center group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`}
        style={{ animationDuration: "60s" }}
      >
        {[...items, ...items].map((ins, i) => (
          <li key={`${ins.name}-${i}`} aria-hidden={i >= items.length} className="flex h-16 shrink-0 items-center px-8 md:h-20 md:px-12">
            <Mark ins={ins} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Seguradoras parceiras em duas faixas infinitas, cada uma para um lado (fundo escuro). */
export function InsurerMarquee() {
  const half = Math.ceil(insurers.length / 2);
  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <Row items={insurers.slice(0, half)} />
      <Row items={insurers.slice(half)} reverse />
    </div>
  );
}
