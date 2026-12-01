import Image from "next/image";
import { Label } from "../Button";
import { InsurerOrbit } from "./InsurerOrbit";
import { ClaimFlow, CostChart } from "./WhyMotion";

function Tag({ n, children, light }: { n: string; children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-xs ${light ? "text-white/70" : "text-muted"}`}>
      <span className="size-1.5 rounded-full bg-copper" />
      {n} / 04 · {children}
    </p>
  );
}

export function WhyBento() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <div data-reveal>
              <Label>Por que a Savá</Label>
            </div>
            <h2 data-reveal data-delay="0.05" className="mt-5 max-w-xl text-[2rem] leading-[1.12] md:text-[2.9rem]">
              Estratégia de family office aplicada aos seguros da sua empresa.
            </h2>
          </div>
          <p data-reveal data-delay="0.1" className="max-w-md leading-relaxed text-muted md:justify-self-end">
            Concentramos todas as apólices, benefícios e contratos em uma visão única. Assim, cada decisão
            é tomada com dados, concorrência real entre seguradoras e acompanhamento próximo.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3 lg:grid-rows-[minmax(300px,auto)_minmax(300px,auto)]">
          {/* 01 imagem alta */}
          <div data-reveal className="group relative min-h-[420px] overflow-hidden rounded-2xl lg:row-span-2">
            <Image src="/images/hero-1.webp" alt="Especialista da Savá em reunião com empresário" fill sizes="(min-width:1024px) 1150px, max(100vw, 760px)" className="object-cover object-[65%_center] transition-transform duration-[1400ms] ease-[var(--ease-out-quint)] card-hover:scale-[1.05]" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />
            <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[0.72rem] font-medium text-ink backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              Seu especialista Savá
            </span>
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <Tag n="01" light>Concierge</Tag>
              <h3 className="mt-3 text-[1.6rem] leading-[1.15]">Um time dedicado que conhece o seu negócio.</h3>
            </div>
          </div>

          {/* 02 todo o mercado: seguradoras conectadas à Savá */}
          <div data-reveal data-delay="0.06" className="group relative overflow-hidden rounded-2xl bg-navy-deep p-5 text-white sm:p-7 lg:col-span-2">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_68%_50%,rgba(191,128,85,0.16),transparent_70%)]" />
            <div className="relative grid h-full gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-6">
              <div className="flex h-full min-w-0 flex-col justify-end">
                <Tag n="02" light>Todo o mercado</Tag>
                <h3 className="mt-3 max-w-sm text-[1.6rem] leading-[1.15]">
                  Cotação online em todas as seguradoras disponíveis, ao mesmo tempo.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                  Uma solicitação, todas as seguradoras comparadas lado a lado.
                </p>
              </div>
              <InsurerOrbit />
            </div>
          </div>

          {/* 03 redução de custos: gráfico progressivo */}
          <div data-reveal data-delay="0.12" className="flex flex-col justify-between gap-10 rounded-2xl bg-copper-soft p-7">
            <CostChart />
            <div>
              <Tag n="03">Custo</Tag>
              <h3 className="mt-3 text-[1.4rem] leading-[1.2]">Redução de custos sem abrir mão da qualidade.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Revisão de coberturas, fim das sobreposições e negociação com base no histórico.
              </p>
            </div>
          </div>

          {/* 04 sinistro: fluxo do aviso à indenização */}
          <div data-reveal data-delay="0.18" className="flex flex-col justify-between gap-10 rounded-2xl bg-white p-7 ring-1 ring-stone/70">
            <ClaimFlow />
            <div>
              <Tag n="04">Sinistro</Tag>
              <h3 className="mt-3 text-[1.4rem] leading-[1.2]">Ao seu lado do aviso à indenização.</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
