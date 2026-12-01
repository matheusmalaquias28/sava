import Image from "next/image";
import { clients, type Client } from "@/lib/clients";
import { Label } from "../Button";

export function ClientMark({
  client,
  className = "",
  tone = "dark",
}: {
  client: Client;
  className?: string;
  tone?: "dark" | "light";
}) {
  if (client.logo) {
    // Versão monocromática: mantém a grade uniforme mesmo com logos de cores e fundos diferentes
    return (
      // scale (propriedade própria no Tailwind v4) não briga com o transform inline do logoScale
      <span className={`relative block h-11 w-[140px] transition-[scale] duration-500 ease-[var(--ease-out-quint)] logo-hover:scale-115 ${className}`} style={client.logoScale ? { transform: `scale(${client.logoScale})` } : undefined}>
        <Image
          src={client.logo}
          alt={client.name}
          fill
          unoptimized
          sizes="140px"
          className={`object-contain transition-opacity duration-300 ${
            tone === "light" ? "opacity-90 [filter:brightness(0)_invert(1)]" : "opacity-80 [filter:brightness(0)] logo-hover:opacity-100"
          }`}
        />
      </span>
    );
  }
  return <span className={`font-head text-[1.05rem] uppercase tracking-[0.08em] ${className}`}>{client.name}</span>;
}

export function Clients() {
  return (
    <section id="clientes" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="container-x">
        <div data-reveal className="flex flex-col items-center text-center">
          <Label>Clientes</Label>
          <h2 className="mt-5 max-w-2xl text-[1.9rem] leading-[1.15] md:text-[2.4rem]">Empresas que movem o Espírito Santo confiam na Savá.</h2>
        </div>

        <div data-reveal data-delay="0.08" className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-stone bg-white">
          <ul className="grid grid-cols-2 gap-px bg-stone sm:grid-cols-3">
            {clients.map((c, i) => (
              <li
                key={c.name}
                className={`group/logo flex min-h-[140px] flex-col items-center justify-center gap-3 bg-white px-4 py-6 text-center ${
                  i === clients.length - 1 && clients.length % 2 === 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <ClientMark client={c} />
                <span className="text-xs text-muted">{c.solutions.map((s) => s.label).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
