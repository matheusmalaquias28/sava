import Image from "next/image";
import { Label } from "../Button";
import { partners } from "@/lib/partners";
import { PartnerCard } from "./PartnerCard";
export function Intro() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Cavalos de xadrez em cobre nas laterais (desktop) */}
      {[
        { src: "/images/cavalo-cobre.webp", side: "left-[3%] 2xl:left-[7%]", tilt: "hover:-rotate-6", delay: "0s" },
        { src: "/images/cavalo-cobre-espelhado.webp", side: "right-[3%] 2xl:right-[7%]", tilt: "hover:rotate-6", delay: "-3s" },
      ].map((k) => (
        <div key={k.src} data-reveal className={`absolute top-20 z-0 hidden xl:block ${k.side}`}>
          <div className="animate-float" style={{ animationDelay: k.delay }}>
            <div className={`group relative h-[300px] w-[140px] cursor-pointer transition-transform duration-700 ease-[var(--ease-out-quint)] hover:-translate-y-3 hover:scale-110 ${k.tilt}`}>
              <Image src={k.src} alt="" fill sizes="140px" className="object-contain drop-shadow-[0_24px_30px_rgba(165,106,66,0.35)] transition-[filter] duration-700 group-hover:drop-shadow-[0_34px_40px_rgba(165,106,66,0.55)]" />
            </div>
          </div>
        </div>
      ))}
      <div className="container-x relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <div data-reveal>
            <Label>Family office corporativo</Label>
          </div>
          <h2 data-reveal data-delay="0.05" className="mt-6 text-[2.5rem] leading-[1.05] tracking-[-0.03em] md:text-[4rem]">
            Não somos um mero cotador.
          </h2>
          <p data-reveal data-delay="0.1" className="mx-auto mt-6 max-w-2xl text-[1.05rem] font-normal leading-relaxed text-muted md:text-[1.25rem]">
            Somos o parceiro que organiza toda a parte de seguros e benefícios da sua empresa, com mais
            qualidade de atendimento e redução real de custos.
          </p>
        </div>

        {/* Sócios: quem está por trás do "parceiro" do manifesto */}
        <div className="mx-auto mt-16 max-w-4xl md:mt-20">
          <div data-reveal className="flex items-center gap-4 text-sm text-muted">
            <span className="h-px flex-1 bg-ink/10" />
            <span>Os sócios por trás de cada atendimento</span>
            <span className="h-px flex-1 bg-ink/10" />
          </div>
          {/* Celular: carrossel com deslize lateral; a partir de sm: grade de 3 */}
          <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
            {partners.map((p, i) => (
              <li key={p.slug} data-reveal data-delay={0.05 + i * 0.08} className="w-[80%] shrink-0 snap-center sm:w-auto">
                <PartnerCard partner={p} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
