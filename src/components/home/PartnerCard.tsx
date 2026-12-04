import Image from "next/image";
import type { Partner } from "@/lib/partners";
import { ArrowUpRight } from "../Icons";

/**
 * Card retangular do sócio. Em repouso mostra área, nome e função; no hover
 * (ou foco/toque) a foto aproxima, o painel sobe e revela a apresentação.
 * No celular abre ao tocar (foco).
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
      {/* Véu navy: base sempre presente, camada extra sobe junto com o painel */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep from-5% via-navy-deep/55 via-30% to-transparent to-60%" />
      <div className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-navy-deep/45 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/95 via-navy-deep/60 to-navy-deep/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-within:opacity-100" />

      {/* Topo: numeração e indicador */}
      <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[0.7rem] font-medium tracking-[0.2em] text-white/70">
        <span>0{index + 1}</span>
        <span className="grid size-9 place-items-center rounded-full border border-white/25 bg-white/5 backdrop-blur-sm transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-out-quint)] group-hover:rotate-45 group-hover:border-copper group-hover:bg-copper group-focus-within:rotate-45 group-focus-within:border-copper group-focus-within:bg-copper">
          <ArrowUpRight className="size-3.5 text-white" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-copper-light">{p.area}</p>
        <h3 className="mt-2 font-head text-[1.45rem] leading-tight">{p.name}</h3>
        <p className="mt-1 text-sm text-white/65">{p.role}</p>

        {/* Conteúdo extra: abre com grid-rows 0fr → 1fr */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[var(--ease-out-quint)] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <div className="translate-y-3 opacity-0 transition-[opacity,transform] delay-100 duration-700 ease-[var(--ease-out-quint)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <span className="mt-5 block h-px w-full bg-white/15" />
              <p className="mt-4 text-sm leading-relaxed text-white/80">{p.bio}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filete cobre que corre na base */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-copper transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-x-100 group-focus-within:scale-x-100" />
    </article>
  );
}
