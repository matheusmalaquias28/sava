import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button, Label } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { InsurerMarquee } from "@/components/InsurerMarquee";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, Check } from "@/components/Icons";
import { InsurerOrbit } from "@/components/home/InsurerOrbit";
import { ClaimFlow, CostChart } from "@/components/home/WhyMotion";
import { manifesto, methodSteps, strategy } from "@/lib/method";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { team } from "@/lib/team";

const description =
  "Conheça o Método Savá: estratégia de family office aplicada aos seguros da sua empresa, com diagnóstico, cotação em todo o mercado, negociação e gestão contínua.";

export const metadata: Metadata = pageMetadata({ title: "Método Savá", description, path: "/metodo-sava" });

const chapters = [
  { n: "01", label: "A estratégia", href: "#estrategia" },
  { n: "02", label: "O método", href: "#metodo" },
  { n: "03", label: "As seguradoras", href: "#seguradoras" },
];

function Chapter({ n, children, light }: { n: string; children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm ${light ? "text-white/60" : "text-muted"}`}>
      <span className="font-head text-copper">{n}</span>
      <span className={`h-px w-8 ${light ? "bg-white/25" : "bg-ink/15"}`} />
      {children}
    </p>
  );
}

/** Ilustração do passo 01: o mapa do que a empresa tem hoje. */
function DiagnosisMap() {
  const rows = [
    { t: "Seguro empresarial", tag: "Sobreposição", tone: "bg-copper-soft text-copper-dark" },
    { t: "Frota", tag: "Economia", tone: "bg-emerald-50 text-emerald-700" },
    { t: "Vida em grupo", tag: "Em dia", tone: "bg-sand text-ink/60" },
    { t: "Responsabilidade civil", tag: "Lacuna", tone: "bg-red-50 text-red-700" },
    { t: "Contratos com clientes", tag: "Revisar", tone: "bg-copper-soft text-copper-dark" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between text-[0.7rem] text-ink/55">
        <span>Mapa de apólices e riscos</span>
        <span className="rounded-full bg-sand px-2 py-0.5">ilustrativo</span>
      </div>
      <ul className="mt-4 divide-y divide-stone/70 rounded-xl ring-1 ring-stone/70">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
            <span className="flex items-center gap-2.5 text-ink/80">
              <Check className="size-3.5 text-copper" />
              {r.t}
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-[0.7rem] font-medium ${r.tone}`}>{r.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const visuals = [
  { node: <DiagnosisMap />, className: "bg-white ring-1 ring-stone/70" },
  {
    node: (
      <div className="flex flex-col items-center gap-5">
        <InsurerOrbit />
        <p className="text-center text-sm text-white/60">Uma solicitação, todas as seguradoras comparadas lado a lado.</p>
      </div>
    ),
    className: "bg-navy-deep text-white bg-[radial-gradient(ellipse_60%_60%_at_50%_45%,rgba(191,128,85,0.18),transparent_70%)]",
  },
  { node: <CostChart />, className: "bg-copper-soft" },
  { node: <ClaimFlow />, className: "bg-white ring-1 ring-stone/70" },
];

export default function MetodoSavaPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ path: "/metodo-sava", name: "Método Savá", description }),
          breadcrumbJsonLd([{ name: "Método Savá", path: "/metodo-sava" }]),
        ]}
      />

      {/* POSICIONAMENTO */}
      <section className="relative h-[82svh] min-h-[600px] overflow-hidden bg-navy-deep text-white">
        <Image src="/images/hero-1.webp" alt="Especialista da Savá em conversa com cliente" fill priority sizes="max(100vw, 160vh, 1000px)" className="object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,23,51,0.92)_0%,rgba(13,23,51,0.6)_50%,rgba(13,23,51,0.15)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-deep to-transparent" />
        <div className="container-x relative z-10 flex h-full flex-col justify-end pb-12 md:pb-16">
          <nav aria-label="Breadcrumb" data-reveal className="flex items-center gap-2 text-sm text-white/65">
            <Link href="/" className="hover:text-white">Início</Link>
            <span>/</span>
            <span className="text-white">Método Savá</span>
          </nav>
          <div data-reveal data-delay="0.05" className="mt-8">
            <Label tone="light">Método Savá</Label>
          </div>
          <h1 data-reveal data-delay="0.1" className="mt-5 max-w-3xl text-[2.6rem] leading-[1.03] tracking-[-0.03em] sm:text-[3.4rem] lg:text-[4.6rem]">
            {manifesto.title}
          </h1>
          <p data-reveal data-delay="0.15" className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            {manifesto.lead}
          </p>
          <ol data-reveal data-delay="0.2" className="mt-12 grid max-w-3xl border-t border-white/15 sm:grid-cols-3">
            {chapters.map((c) => (
              <li key={c.n}>
                <a href={c.href} className="group flex items-center justify-between gap-3 py-4 pr-6 text-sm text-white/75 transition-colors hover:text-white">
                  <span>
                    <span className="mr-2 font-head text-copper-light">{c.n}</span>
                    {c.label}
                  </span>
                  <ArrowRight className="size-3.5 rotate-90 opacity-50 transition-transform duration-500 group-hover:translate-y-0.5 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 01 · ESTRATÉGIA */}
      <section id="estrategia" className="scroll-mt-24 py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <div data-reveal>
              <Chapter n="01">A estratégia</Chapter>
            </div>
            <h2 data-reveal data-delay="0.05" className="mt-6 max-w-xl text-[2rem] leading-[1.12] md:text-[2.9rem]">
              {strategy.title}
            </h2>
            <p data-reveal data-delay="0.1" className="mt-6 max-w-lg leading-relaxed text-muted">
              {strategy.text}
            </p>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-stone ring-1 ring-stone sm:grid-cols-3">
              {strategy.pillars.map((p, i) => (
                <li key={p.title} data-reveal data-delay={0.1 + i * 0.06} className="bg-paper p-5">
                  <span className="block size-1.5 rotate-45 bg-copper" />
                  <h3 className="mt-4 text-[1.1rem] leading-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-delay="0.1" className="relative min-h-[460px] overflow-hidden rounded-2xl lg:min-h-[560px]">
            <Image src="/images/hero-2.webp" alt="Executiva observando a baía de Vitória do alto de um escritório" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-[68%_center]" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-7 font-head text-[1.4rem] leading-snug text-white md:text-[1.6rem]">
              Cada movimento pensado com antecedência, como no xadrez.
            </p>
          </div>
        </div>
      </section>

      {/* 02 · MÉTODO */}
      <section id="metodo" className="scroll-mt-24 bg-sand/50 py-16 md:py-24">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <div data-reveal>
                <Chapter n="02">O método</Chapter>
              </div>
              <h2 data-reveal data-delay="0.05" className="mt-6 max-w-xl text-[2rem] leading-[1.12] md:text-[2.9rem]">
                Como entregamos mais qualidade e menos custo
              </h2>
            </div>
            <p data-reveal data-delay="0.1" className="max-w-md leading-relaxed text-muted md:justify-self-end">
              A estratégia vira prática em quatro movimentos, repetidos a cada ciclo de renovação.
            </p>
          </div>

          <ol className="relative mt-14 space-y-4 md:space-y-6">
            {/* Trilho que liga os quatro passos */}
            <span aria-hidden className="absolute bottom-10 left-[1.45rem] top-10 hidden w-px bg-copper/30 lg:block" />
            {methodSteps.map((s, i) => (
              <li key={s.n} data-reveal className="relative grid gap-6 rounded-2xl bg-paper p-6 ring-1 ring-stone/60 md:p-8 lg:grid-cols-[3rem_1fr_1fr] lg:gap-10 lg:bg-transparent lg:p-0 lg:ring-0">
                <span className="relative z-10 grid size-12 place-items-center rounded-full bg-copper font-head text-sm text-white shadow-[0_0_0_6px_var(--color-sand)] max-lg:hidden">
                  {s.n}
                </span>
                <div className="lg:py-8">
                  <p className="font-head text-sm text-copper lg:hidden">{s.n}</p>
                  <h3 className="text-[1.6rem] leading-tight md:text-[1.9rem]">{s.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">{s.text}</p>
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm text-ink/80 ring-1 ring-stone/70">
                    <Check className="size-3.5 text-copper" />
                    {s.gain}
                  </p>
                </div>
                <div className={`flex flex-col justify-center rounded-2xl p-6 md:p-8 ${visuals[i].className}`}>{visuals[i].node}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 · SEGURADORAS */}
      <section id="seguradoras" className="scroll-mt-24 bg-navy-deep py-16 text-white md:py-24">
        <div className="container-x">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div data-reveal>
              <Chapter n="03" light>As seguradoras</Chapter>
            </div>
            <h2 data-reveal data-delay="0.05" className="mt-6 max-w-2xl text-[2rem] leading-[1.12] md:text-[2.9rem]">
              Todo o mercado na mesa, a favor da sua empresa
            </h2>
            <p data-reveal data-delay="0.1" className="mt-5 max-w-xl leading-relaxed text-white/65">
              Das grandes seguradoras às especializadas, todas recebem o mesmo desenho de coberturas ao mesmo
              tempo. Você compara propostas reais, lado a lado, e decide com clareza.
            </p>
          </div>
        </div>

        {/* Duas faixas infinitas de logos, uma para cada lado (largura total) */}
        <div data-reveal className="mt-12 md:mt-16">
          <InsurerMarquee />
        </div>

        <div className="container-x mt-12 flex flex-col items-center text-center md:mt-16">
          <p data-reveal className="font-head text-[1.6rem] leading-tight md:text-[2rem]">
            <span className="text-copper-light">+40</span> seguradoras parceiras
          </p>
          <div data-reveal data-delay="0.05" className="mt-8">
            <Button href={whatsappLink()} variant="gold" icon="whatsapp">Quero uma cotação em todo o mercado</Button>
          </div>
        </div>
      </section>

      <CtaBanner people={team} />
    </>
  );
}
