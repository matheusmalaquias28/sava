"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/* ───────────────────────── utilitários ───────────────────────── */

const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** true quando o visitante pediu menos animação no sistema. */
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Fica true (uma vez) quando o elemento entra na tela. */
function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return [ref, inView] as const;
}

/* ─────────────── 03 · redução de custo progressiva ─────────────── */

const bars = [
  { label: "Hoje", h: 100 },
  { label: "1ª renov.", h: 86 },
  { label: "2ª renov.", h: 76 },
  { label: "3ª renov.", h: 69 },
  { label: "4ª renov.", h: 64 },
];

export function CostChart() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  // Pontos do topo de cada barra (viewBox 0 0 250 120), para a linha de tendência
  const pts = bars.map((b, i) => `${25 + i * 50},${120 - b.h * 1.1}`).join(" ");

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between text-[0.7rem] text-ink/55">
        <span>Custo total da carteira</span>
        <span className="rounded-full bg-white/70 px-2 py-0.5">ilustrativo</span>
      </div>
      <div className="relative mt-4 h-[120px]">
        <div className="absolute inset-0 flex items-end justify-between gap-2.5">
          {bars.map((b, i) => (
            <div key={b.label} className="flex h-full flex-1 items-end">
              <div
                style={{ height: `${b.h}%`, transitionDelay: `${i * 0.12}s` }}
                className={`w-full origin-bottom rounded-t-md transition-transform duration-[900ms] ease-[var(--ease-out-quint)] ${
                  i === 0 ? "bg-ink/15" : i === bars.length - 1 ? "bg-copper" : "bg-copper/45"
                } ${inView ? "scale-y-100" : "scale-y-0"}`}
              />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 250 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <polyline
            points={pts}
            fill="none"
            stroke="#a56a42"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            className={`why-draw ${inView ? "why-run" : ""}`}
          />
        </svg>
      </div>
      <div className="mt-2 flex justify-between gap-2.5 text-center text-[0.66rem] text-ink/50">
        {bars.map((b) => (
          <span key={b.label} className="flex-1">
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── 04 · do aviso à indenização ─────────────── */

const steps = [
  { t: "Aviso do sinistro", d: "Abrimos o aviso com a seguradora por você." },
  { t: "Documentação", d: "Reunimos e conferimos tudo o que for pedido." },
  { t: "Regulação acompanhada", d: "Acompanhamos vistoria, análise e prazos." },
  { t: "Indenização", d: "Valor liberado e caso encerrado." },
];

export function ClaimFlow() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);

  // Avança uma etapa a cada 1,6 s, segura no fim e recomeça
  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setTick((t) => (t + 1) % (steps.length + 2)), 1600);
    return () => clearInterval(id);
  }, [inView, reduced]);

  const active = reduced ? steps.length - 1 : inView ? Math.min(tick, steps.length - 1) : 0;

  return (
    <div ref={ref} className="relative">
      {/* trilho e preenchimento */}
      <span className="absolute bottom-3.5 left-[13px] top-3.5 w-px bg-stone" aria-hidden />
      <span
        aria-hidden
        style={{ height: `calc((100% - 1.75rem) * ${active / (steps.length - 1)})` }}
        className="absolute left-[13px] top-3.5 w-px bg-copper transition-[height] duration-700 ease-[var(--ease-out-quint)]"
      />
      <ol className="relative space-y-3.5">
        {steps.map((s, i) => {
          const done = i < active;
          const now = i === active;
          return (
            <li key={s.t} className="flex gap-3.5">
              <span
                className={`relative grid size-7 shrink-0 place-items-center rounded-full text-[0.7rem] transition-colors duration-500 ${
                  done || now ? "bg-copper text-white" : "bg-paper text-ink/60 ring-1 ring-stone"
                }`}
              >
                {now && !reduced && <span className="absolute inset-0 animate-ping rounded-full bg-copper/40" />}
                {done ? (
                  <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                    <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <div className="pt-0.5">
                <p className={`text-sm transition-colors duration-500 ${done || now ? "text-ink" : "text-ink/50"}`}>{s.t}</p>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${now ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="min-h-0 overflow-hidden text-xs text-muted">{s.d}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
