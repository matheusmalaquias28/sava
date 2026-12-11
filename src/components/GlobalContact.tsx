"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Seção de contato presente em todas as páginas, exceto nas que já têm a
 * sua própria (contato e páginas de solução, com o responsável do ramo).
 */
export function GlobalContact({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hasOwn = pathname === "/contato" || /^\/solucoes\/[^/]+/.test(pathname);
  return hasOwn ? null : children;
}
