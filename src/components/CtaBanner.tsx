import Image from "next/image";
import { whatsappLink } from "@/lib/site";
import { partners } from "@/lib/partners";
import { Button, Label } from "./Button";

export function CtaBanner({
  title = "Fale direto com quem vai cuidar da sua empresa",
  // [A CONFIRMAR] com o cliente o compromisso de acompanhamento pelos sócios
  text = "Receba um diagnóstico das suas apólices e benefícios, com os próximos passos e o acompanhamento de perto dos sócios da Savá.",
  whatsapp = whatsappLink(),
}: {
  title?: string;
  text?: string;
  whatsapp?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      {/* Brilho cobre discreto atrás dos retratos */}
      <div className="absolute -right-40 top-1/2 -z-10 size-[640px] -translate-y-1/2 rounded-full bg-copper/10 blur-3xl" />
      <div className="container-x grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <div data-reveal>
            <Label tone="light">Fale com a Savá</Label>
          </div>
          <h2 data-reveal data-delay="0.05" className="mt-6 max-w-xl text-[2.1rem] leading-[1.1] md:text-[3.1rem]">
            {title}
          </h2>
          <p data-reveal data-delay="0.1" className="mt-5 max-w-md leading-relaxed text-white/75">
            {text}
          </p>
          <div data-reveal data-delay="0.15" className="mt-9 flex flex-wrap gap-3">
            <Button href={whatsapp} variant="gold" icon="whatsapp">
              Falar com um especialista
            </Button>
            <Button href="/contato" variant="outline-light">
              Enviar mensagem
            </Button>
          </div>
        </div>

        {/* Retratos dos sócios em escada */}
        <ul className="grid grid-cols-3 gap-3 sm:gap-4">
          {partners.map((p, i) => (
            <li key={p.slug} data-reveal data-delay={0.1 + i * 0.08}>
              {/* Deslocamento no figure: o data-reveal anima o transform do li */}
              <figure className={i === 1 ? "translate-y-8 sm:translate-y-12" : ""}>
                <div className="relative aspect-[3/4.2] overflow-hidden rounded-xl ring-1 ring-white/10">
                  <Image
                    src={p.photo}
                    alt={`${p.name}, ${p.role.toLowerCase()} da Savá Seguros`}
                    fill
                    sizes="(min-width:1024px) 260px, 33vw"
                    style={{ objectPosition: p.focus }}
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-deep/70 to-transparent" />
                </div>
                <figcaption className="mt-3">
                  <span className="block font-head text-[0.95rem] leading-tight sm:text-base">{p.name}</span>
                  <span className="mt-0.5 block text-xs text-white/55">{p.area}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
