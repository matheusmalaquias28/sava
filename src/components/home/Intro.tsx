import Image from "next/image";
import { Label } from "../Button";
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
      </div>
    </section>
  );
}
