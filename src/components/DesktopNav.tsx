"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { solutionsByCategory, type CategoryId } from "@/lib/solutions";
import { ArrowUpRight, SolutionIcon } from "./Icons";

const groups = solutionsByCategory();

/** Rótulos curtos do menu (as categorias completas continuam nas páginas). */
const navLabels: Record<CategoryId, string> = {
  patrimonio: "Seguros Empresariais",
  pessoas: "Benefícios",
  riscos: "Riscos Corporativos",
  crescimento: "Consórcio",
};

type Item =
  | { kind: "link"; label: string; href: string; match: (p: string) => boolean }
  | { kind: "group"; id: CategoryId; label: string; items: (typeof groups)[number]["items"] };

const items: Item[] = [
  { kind: "link", label: "Início", href: "/", match: (p) => p === "/" },
  { kind: "link", label: "Quem Somos", href: "/#sobre", match: () => false },
  { kind: "link", label: "Método Savá", href: "/metodo-sava", match: (p) => p === "/metodo-sava" },
  ...groups.map((g): Item => {
    // Categoria com uma só solução (Consórcio) vira link direto, sem dropdown
    if (g.items.length === 1) {
      const href = `/solucoes/${g.items[0].slug}`;
      return { kind: "link", label: navLabels[g.id], href, match: (p) => p === href };
    }
    return { kind: "group", id: g.id, label: navLabels[g.id], items: g.items };
  }),
  { kind: "link", label: "Contato", href: "/contato", match: (p) => p === "/contato" },
];

/** Menu horizontal do desktop, com dropdown das soluções de cada categoria. */
export function DesktopNav({ ink, className = "" }: { ink: boolean; className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<CategoryId | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    // O header some ao rolar a página; o painel fecharia "solto" na tela
    const onScroll = () => setOpen(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  const show = (id: CategoryId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const hide = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  const base = "flex h-11 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-[0.84rem] font-medium tracking-[-0.005em] transition-colors 2xl:px-3.5";
  const tone = (active: boolean) =>
    ink
      ? active
        ? "bg-ink/8 text-ink"
        : "text-ink/70 hover:bg-ink/5 hover:text-ink"
      : active
        ? "bg-white/12 text-white"
        : "text-white/80 hover:bg-white/8 hover:text-white";

  return (
    <nav aria-label="Menu principal" className={className}>
      <ul className="flex items-center gap-0.5">
        {items.map((item) => {
          if (item.kind === "link") {
            const active = item.match(pathname);
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} className={`${base} ${tone(active)}`}>
                  {item.label}
                </Link>
              </li>
            );
          }

          const isOpen = open === item.id;
          const active = item.items.some((s) => pathname === `/solucoes/${s.slug}`);
          return (
            <li key={item.id} className="relative" onMouseEnter={() => show(item.id)} onMouseLeave={hide}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`nav-${item.id}`}
                // Só abre: no mouse o hover já abriu, e um toggle aqui fecharia o painel no clique
                onClick={() => show(item.id)}
                onBlur={(e) => !e.currentTarget.parentElement?.contains(e.relatedTarget) && hide()}
                className={`${base} ${tone(active || isOpen)}`}
              >
                {item.label}
                <svg viewBox="0 0 12 12" aria-hidden className={`size-3 opacity-60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                  <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* pt-3 funciona como ponte: o mouse passa do botão ao painel sem fechar */}
              <div
                id={`nav-${item.id}`}
                onBlur={(e) => !e.currentTarget.parentElement?.contains(e.relatedTarget) && hide()}
                className={`absolute left-1/2 top-full w-[21rem] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-quint)] ${
                  isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                }`}
              >
                <ul className="rounded-2xl border border-white/12 bg-navy-deep/[0.92] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_60px_-20px_rgba(5,10,25,0.8)] backdrop-blur-[22px] backdrop-saturate-[160%]">
                  {item.items.map((s) => {
                    const here = pathname === `/solucoes/${s.slug}`;
                    return (
                      <li key={s.slug}>
                        <Link
                          href={`/solucoes/${s.slug}`}
                          aria-current={here ? "page" : undefined}
                          className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[0.92rem] transition-colors ${
                            here ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/8 hover:text-white"
                          }`}
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/8 text-copper-light transition-colors group-hover:bg-copper group-hover:text-white">
                            <SolutionIcon name={s.icon} className="size-[17px]" />
                          </span>
                          <span className="flex-1 font-head tracking-[-0.01em]">{s.menuTitle}</span>
                          <ArrowUpRight className="size-3.5 shrink-0 opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
