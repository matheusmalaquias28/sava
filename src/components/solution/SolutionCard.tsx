import Image from "next/image";
import Link from "next/link";
import type { Solution } from "@/lib/solutions";

/**
 * Card de solução: foto limpa (sem degradê) e um painel sólido na base com
 * título, resumo e botão. No hover o painel sobe e mostra os destaques.
 * O painel fica por cima da foto, então o card não muda de altura no hover.
 */
export function SolutionCard({ solution: s }: { solution: Solution }) {
  return (
    <Link
      href={`/solucoes/${s.slug}`}
      className="group relative isolate flex h-[440px] flex-col overflow-hidden rounded-2xl bg-sand ring-1 ring-stone/70 sm:h-[470px]"
    >
      {/* A foto ocupa só o espaço acima do painel (e encolhe quando o painel cresce no hover) */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Image
          src={s.image}
          alt={s.imageAlt}
          fill
          // Área ~330px de altura com object-cover: a foto aparece com ~altura × 1,77 de largura
          sizes="(min-width: 640px) 700px, 620px"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-quint)] card-hover:scale-[1.04]"
        />
      </div>

      <div className="relative border-b-2 border-copper/0 bg-white px-6 pb-6 pt-5 transition-colors duration-500 card-hover:border-copper md:px-7">
        <div className="flex items-end justify-between gap-5">
          <div>
            <h3 className="text-[1.35rem] leading-[1.15] text-ink">{s.title}</h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{s.summary}</p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/70 text-ink transition-colors duration-500 card-hover:border-navy card-hover:bg-navy card-hover:text-white">
            <svg viewBox="0 0 16 16" aria-hidden className="size-4 transition-transform duration-500 card-hover:translate-x-0.5">
              <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        {/* Destaques: escondidos até o hover (ou foco pelo teclado) */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[var(--ease-out-quint)] card-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <div className="min-h-0 overflow-hidden">
            <ul className="flex flex-wrap gap-1.5 pt-4 opacity-0 transition-opacity duration-500 card-hover:opacity-100 group-focus-visible:opacity-100">
              {s.highlights.map((h) => (
                <li key={h} className="rounded-full border border-stone bg-paper px-2.5 py-1 text-[0.72rem] text-ink/75">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Link>
  );
}
