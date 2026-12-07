"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { legalPaths } from "@/lib/legal";
import { DesktopNav } from "./DesktopNav";
import { LanguageToggle } from "./LanguageToggle";
import { SiteMenu } from "./SiteMenu";

const timeFmt = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
const subscribeClock = (cb: () => void) => {
  const id = setInterval(cb, 15000);
  return () => clearInterval(id);
};
function useVitoriaTime() {
  return useSyncExternalStore(subscribeClock, () => timeFmt.format(new Date()), () => "");
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const lastY = useRef(0);
  const time = useVitoriaTime();

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenu(false);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Some ao descer, volta ao subir (como no spectup)
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > 240 && y > lastY.current);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fora da hero: barra branca sólida em largura total, com logo e textos escuros
  const solid = scrolled && !menu;
  // Páginas claras (documentos legais) também usam tons escuros já no topo
  const ink = solid || (legalPaths.includes(pathname) && !menu);
  const capsule = "rounded-2xl";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[95] isolate px-3 transition-[translate,padding] duration-700 ease-[var(--ease-out-quint)] md:px-5 ${
          solid ? "py-1.5 md:py-2" : "pt-3 md:pt-4"
        } ${hidden && !menu ? "-translate-y-[130%]" : "translate-y-0"}`}
      >
        {/* Fundo branco que desce do topo quando a página sai da hero */}
        <span
          aria-hidden
          className={`absolute inset-0 -z-10 bg-white shadow-[0_1px_0_rgba(15,22,38,0.08),0_12px_30px_-18px_rgba(15,22,38,0.25)] transition-[translate,opacity] duration-700 ease-[var(--ease-out-quint)] ${
            solid ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
          }`}
        />
        <div className="flex w-full items-center justify-between gap-3">
          <Link
            href="/"
            aria-label="Savá Seguros, página inicial"
            onClick={() => setMenu(false)}
            className={`flex h-14 shrink-0 items-center px-4 md:h-[60px] md:px-5 ${capsule}`}
          >
            <span className="relative block aspect-[2433/1086] h-9 md:h-10">
              <Image
                src="/brand/logo-horizontal-branco.svg"
                alt="Savá Seguros"
                fill
                priority
                unoptimized
                className={`object-contain object-left transition-opacity duration-300 ${ink ? "opacity-0" : "opacity-100"}`}
              />
              <Image
                src="/brand/logo-horizontal.svg"
                alt=""
                fill
                priority
                unoptimized
                className={`object-contain object-left transition-opacity duration-300 ${ink ? "opacity-100" : "opacity-0"}`}
              />
            </span>
          </Link>

          <DesktopNav ink={ink} className={`hidden h-[60px] items-center p-2 xl:flex ${capsule}`} />

          <div className={`flex h-14 items-center gap-1.5 p-1.5 md:h-[60px] md:gap-2 md:p-2 ${capsule}`}>
            <span
              className={`hidden items-center gap-2 px-3 text-xs font-medium tracking-wide 2xl:flex ${ink ? "text-ink/60" : "text-white/70"}`}
              translate="no"
            >
              <span className="size-1.5 rounded-full bg-copper" />
              Vitória, ES{time && <span className="tabular-nums"> · {time}</span>}
            </span>
            <LanguageToggle dark={!ink} />
            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              aria-label={menu ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menu}
              aria-controls="site-menu"
              className={`flex h-11 items-center gap-3 rounded-xl border px-4 xl:hidden text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                ink ? "border-ink/12 bg-ink/5 text-ink hover:bg-ink/10" : "border-white/15 bg-white/8 text-white hover:bg-white/15"
              }`}
            >
              <span className="hidden sm:inline">{menu ? "Fechar" : "Menu"}</span>
              <span className="relative block h-2.5 w-4">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-500 ${menu ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] bg-current transition-all duration-500 ${menu ? "top-1 w-4 -rotate-45" : "top-2.5 w-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <SiteMenu open={menu} onClose={() => setMenu(false)} />
    </>
  );
}
