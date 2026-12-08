import Image from "next/image";
import type { Partner } from "@/lib/partners";

/**
 * Card retangular do sócio (só na seção institucional): função e nome sobre a foto.
 * No hover (ou foco/toque) a foto aproxima e o filete cobre corre na base.
 */
export function PartnerCard({ partner: p, index }: { partner: Partner; index: number }) {
  return (
    <article
      tabIndex={0}
      aria-label={`${p.name}, ${p.role}`}
      className="group relative isolate aspect-[3/4] overflow-hidden rounded-2xl bg-navy-deep text-left text-white outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
    >
      <Image
        src={p.photo}
        alt={`${p.name}, ${p.role.toLowerCase()} da Savá Seguros`}
        fill
        sizes="(min-width:1024px) 420px, (min-width:640px) 45vw, 90vw"
        style={{ objectPosition: p.focus }}
        className="-z-20 object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
      />
      {/* Véu navy para leitura do nome */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep from-5% via-navy-deep/55 via-30% to-transparent to-60%" />
      <div className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-navy-deep/45 to-transparent" />

      {/* Topo: numeração */}
      <div className="absolute inset-x-5 top-5 text-[0.7rem] font-medium tracking-[0.2em] text-white/70">
        <span>0{index + 1}</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-copper-light">{p.role}</p>
        <h3 className="mt-2 font-head text-[1.45rem] leading-tight">{p.name}</h3>
      </div>

      {/* Filete cobre que corre na base */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-copper transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-x-100 group-focus-within:scale-x-100" />
    </article>
  );
}
