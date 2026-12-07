import Image from "next/image";
import { attendantPhone, attendantWhatsapp, team } from "@/lib/team";
import { Label } from "./Button";
import { ArrowUpRight, Phone, WhatsApp } from "./Icons";

/**
 * Responsáveis pelo atendimento de cada ramo: nome, foto e contato direto.
 * Única seção de pessoas de atendimento da home; também usada em /contato.
 */
export function TeamSection({
  id = "atendimento",
  title = "Quem cuida de cada ramo da sua empresa",
  text = "Cada ramo tem um responsável dedicado. Fale direto com quem vai acompanhar a sua empresa, do diagnóstico à renovação.",
  className = "",
}: {
  id?: string;
  title?: string;
  text?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <div data-reveal>
              <Label>Atendimento por ramo</Label>
            </div>
            <h2 data-reveal data-delay="0.05" className="mt-5 max-w-xl text-[2rem] leading-[1.12] md:text-[2.9rem]">
              {title}
            </h2>
          </div>
          <p data-reveal data-delay="0.1" className="max-w-md leading-relaxed text-muted md:justify-self-end">
            {text}
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {team.map((a, i) => {
            const phone = attendantPhone(a);
            return (
              <li key={a.slug} data-reveal data-delay={i * 0.08}>
                <article className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-stone/70 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(13,23,51,0.45)] md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="relative block size-24 shrink-0">
                      <span className="block size-full overflow-hidden rounded-full ring-4 ring-sand">
                        <Image
                          src={a.photo}
                          alt={`${a.name}, responsável por ${a.branch.toLowerCase()} na Savá Seguros`}
                          width={192}
                          height={192}
                          style={a.focus ? { objectPosition: a.focus } : undefined}
                          className="size-full object-cover transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-[1.06]"
                        />
                      </span>
                      <span aria-label="Online" className="absolute bottom-1 right-1 size-4 rounded-full bg-[#25d366] ring-[3px] ring-white" />
                    </span>
                    <span className="font-head text-sm text-muted">0{i + 1}</span>
                  </div>

                  <p className="mt-6 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-copper-dark">{a.branch}</p>
                  <h3 className="mt-2 text-[1.5rem] leading-tight">{a.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{a.scope}</p>

                  <div className="mt-auto pt-7">
                    <a
                      href={attendantWhatsapp(a)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl bg-copper px-4 py-3 text-white transition-colors hover:bg-copper-dark"
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium">
                        <WhatsApp className="size-4" />
                        Falar com {a.firstName}
                      </span>
                      <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                    </a>
                    <a href={phone.tel} className="mt-3 flex items-center gap-2 text-sm tabular-nums text-ink/70 hover:text-ink">
                      <Phone className="size-4 text-copper" />
                      {phone.display}
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
