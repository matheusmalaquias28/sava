import { whatsappLink } from "@/lib/site";
import { attendantPhone, attendantWhatsapp, type Attendant } from "@/lib/team";
import { Button, Label } from "./Button";
import { WhatsApp } from "./Icons";
import { KnightSymbol } from "./KnightSymbol";
import { AttendantPhoto } from "./solution/ConsultantAvatar";

/** Cartão de contato direto com o responsável de um ramo (fundo escuro). */
function AttendantContact({ a, service }: { a: Attendant; service?: string }) {
  const phone = attendantPhone(a);
  return (
    <li className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm sm:flex-nowrap sm:p-5">
      <AttendantPhoto attendant={a} size={64} ring="navy" />
      <div className="min-w-0 flex-1">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-copper-light">{a.branch}</p>
        <p className="mt-1 font-head text-[1.15rem] leading-tight">{a.name}</p>
        <a href={phone.tel} className="mt-0.5 block text-sm tabular-nums text-white/60 hover:text-white">
          {phone.display}
        </a>
      </div>
      <a
        href={attendantWhatsapp(a, service)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com ${a.name} no WhatsApp`}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-copper px-4 text-sm font-medium text-white transition-colors hover:bg-copper-dark"
      >
        <WhatsApp className="size-4" />
        <span>WhatsApp</span>
      </a>
    </li>
  );
}

/**
 * Faixa final de contato. Os sócios ficam só na seção institucional: aqui
 * aparecem os responsáveis pelo atendimento (`people`), quando a página pede.
 */
export function CtaBanner({
  title,
  text,
  whatsapp,
  people = [],
  service,
}: {
  title?: string;
  text?: string;
  whatsapp?: string;
  people?: Attendant[];
  service?: string;
}) {
  const single = people.length === 1 ? people[0] : null;
  const heading = title ?? (single ? `Fale direto com ${single.name}` : "Fale direto com quem vai cuidar da sua empresa");
  const body =
    text ??
    (single
      ? `${single.firstName} é o responsável por ${single.branch.toLowerCase()} na Savá e acompanha a sua empresa do diagnóstico à renovação.`
      : "Receba um diagnóstico das suas apólices e benefícios, com os próximos passos e um especialista dedicado ao seu ramo.");
  const wa = whatsapp ?? (single ? attendantWhatsapp(single, service) : whatsappLink());

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      <div className="absolute -right-40 top-1/2 -z-10 size-[640px] -translate-y-1/2 rounded-full bg-copper/10 blur-3xl" />
      {people.length === 0 && (
        <KnightSymbol className="pointer-events-none absolute -bottom-16 right-[6%] -z-10 hidden h-[26rem] w-auto opacity-[0.07] lg:block" knightFill="#fff" crownFill="#BF8055" />
      )}
      <div className={`container-x grid items-center gap-12 py-20 md:py-28 ${people.length ? "lg:grid-cols-[1fr_1fr] lg:gap-16" : ""}`}>
        <div>
          <div data-reveal>
            <Label tone="light">Fale com a Savá</Label>
          </div>
          <h2 data-reveal data-delay="0.05" className="mt-6 max-w-xl text-[2.1rem] leading-[1.1] md:text-[3.1rem]">
            {heading}
          </h2>
          <p data-reveal data-delay="0.1" className="mt-5 max-w-md leading-relaxed text-white/75">
            {body}
          </p>
          <div data-reveal data-delay="0.15" className="mt-9 flex flex-wrap gap-3">
            <Button href={wa} variant="gold" icon="whatsapp">
              {single ? `Falar com ${single.firstName}` : "Falar com um especialista"}
            </Button>
            <Button href="/contato" variant="outline-light">
              Enviar mensagem
            </Button>
          </div>
        </div>

        {people.length > 0 && (
          <ul data-reveal data-delay="0.1" className="space-y-3">
            {people.map((a) => (
              <AttendantContact key={a.slug} a={a} service={service} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
