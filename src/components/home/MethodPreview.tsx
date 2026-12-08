import Image from "next/image";
import Link from "next/link";
import { manifesto, methodSteps, strategy } from "@/lib/method";
import { Button, Label } from "../Button";

/**
 * Resumo do Método Savá na home: posicionamento, estratégia e os quatro passos
 * em uma só narrativa. O conteúdo completo fica em /metodo-sava.
 */
export function MethodPreview() {
  return (
    <section id="metodo" className="relative scroll-mt-24 overflow-hidden py-16 md:py-24">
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
            <Label>Método Savá</Label>
          </div>
          <h2 data-reveal data-delay="0.05" className="mt-6 text-[2.5rem] leading-[1.05] tracking-[-0.03em] md:text-[4rem]">
            {manifesto.title}
          </h2>
          <p data-reveal data-delay="0.1" className="mx-auto mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-muted md:text-[1.25rem]">
            {manifesto.lead}
          </p>
        </div>

        {/* Ponte entre o posicionamento e os passos */}
        <div data-reveal className="mx-auto mt-14 flex max-w-4xl items-center gap-4 text-center text-sm text-muted md:mt-16">
          <span className="h-px flex-1 bg-ink/10" />
          <span className="max-w-xl">{strategy.title.replace(/\.$/, "")}, em quatro movimentos</span>
          <span className="h-px flex-1 bg-ink/10" />
        </div>

        <ol className="mx-auto mt-10 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {methodSteps.map((s, i) => (
            <li key={s.n} data-reveal data-delay={i * 0.06} className="relative flex flex-col rounded-2xl bg-white p-6 ring-1 ring-stone/70">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-copper font-head text-xs text-white">{s.n}</span>
                {i < methodSteps.length - 1 && <span aria-hidden className="hidden h-px flex-1 bg-copper/30 lg:block" />}
              </div>
              <h3 className="mt-5 text-[1.2rem] leading-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.gain}.</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <Button href="/metodo-sava">Conheça o Método Savá</Button>
          <Link href="/metodo-sava#seguradoras" className="text-sm text-ink/70 underline decoration-copper/50 underline-offset-4 hover:text-ink">
            Mais de 40 seguradoras parceiras
          </Link>
        </div>
      </div>
    </section>
  );
}
