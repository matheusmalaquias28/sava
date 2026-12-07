import Image from "next/image";
import { insurers } from "@/lib/insurers";

/** Grade das seguradoras parceiras, em versão branca para fundo escuro. */
export function InsurerGrid() {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {insurers.map((ins, i) => (
        <li
          key={ins.name}
          data-reveal
          data-delay={(i % 6) * 0.04}
          className="group flex h-24 items-center justify-center bg-navy-deep px-4 text-center transition-colors duration-500 hover:bg-[#13204a] md:h-28"
        >
          {ins.logo ? (
            <span className="relative block h-9 w-[120px]">
              <Image
                src={ins.logo}
                alt={ins.name}
                fill
                sizes="120px"
                className="object-contain opacity-75 [filter:brightness(0)_invert(1)] transition-opacity duration-500 group-hover:opacity-100"
              />
            </span>
          ) : (
            <span className="font-head text-[1.02rem] leading-tight tracking-[-0.01em] text-white/75 transition-colors duration-500 group-hover:text-white">
              {ins.name}
            </span>
          )}
        </li>
      ))}
      {/* Fecha a última linha da grade com um bloco de destaque */}
      <li className="flex h-24 items-center justify-center gap-3 bg-copper/90 px-5 text-sm text-white md:h-28">
        <span className="font-head text-[1.6rem] leading-none">+</span>
        <span className="text-left leading-snug">e demais seguradoras do mercado</span>
      </li>
    </ul>
  );
}
