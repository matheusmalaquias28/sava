import { fullAddress, site, whatsappLink } from "@/lib/site";
import { getSolution } from "@/lib/solutions";
import { attendantFor, attendantPhone, attendantWhatsapp } from "@/lib/team";
import { HubSpotForm } from "./HubSpotForm";
import { Label } from "./Button";
import { Mail, Phone, Pin, WhatsApp } from "./Icons";
import { AttendantPhoto } from "./solution/ConsultantAvatar";

export function ContactSection({
  title = "Fale com um especialista da Savá",
  text = "Conte o momento da sua empresa. Um especialista retorna com um diagnóstico e os próximos passos, sem compromisso.",
  defaultSolution,
  id = "contato",
}: {
  title?: string;
  text?: string;
  defaultSolution?: string;
  id?: string;
}) {
  // Em páginas de solução, o contato é o do responsável pelo ramo
  const a = defaultSolution ? attendantFor(defaultSolution) : null;
  const phone = a ? attendantPhone(a) : { display: site.phoneDisplay, tel: site.phoneHref };
  const wa = a ? attendantWhatsapp(a, getSolution(defaultSolution!)?.title) : whatsappLink();
  const items = [
    { icon: WhatsApp, label: a ? `WhatsApp de ${a.name}` : "WhatsApp", value: phone.display, href: wa },
    { icon: Phone, label: "Telefone", value: phone.display, href: phone.tel },
    { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    { icon: Pin, label: "Escritório", value: fullAddress, href: site.mapsUrl },
  ];
  return (
    <section id={id} className="scroll-mt-24 py-16 md:py-24">
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div data-reveal className="flex flex-col justify-between rounded-3xl bg-navy-deep p-8 text-white md:p-10">
            <div>
              <Label tone="light">Contato</Label>
              <h2 className="mt-5 text-[2rem] leading-[1.1] md:text-[2.6rem]">{title}</h2>
              <p className="mt-5 max-w-md leading-relaxed text-white/65">{text}</p>
              {a && (
                <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.05] p-4">
                  <AttendantPhoto attendant={a} size={56} ring="navy" />
                  <div>
                    <p className="text-xs text-white/55">Responsável por {a.branch.toLowerCase()}</p>
                    <p className="mt-0.5 font-head text-[1.1rem]">{a.name}</p>
                  </div>
                </div>
              )}
            </div>
            <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {items.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 py-4"
                  >
                    <c.icon className="mt-0.5 size-[18px] shrink-0 text-copper" />
                    <span className="min-w-0">
                      <span className="block text-xs text-white/50">{c.label}</span>
                      <span className="mt-0.5 block break-words text-[0.95rem] text-white transition-colors group-hover:text-copper-soft">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-delay="0.1" className="rounded-3xl bg-sand p-6 md:p-10">
            <h3 className="text-xl">Solicite um contato</h3>
            <p className="mt-1.5 text-sm text-muted">Respondemos em horário comercial.</p>
            <div className="mt-7">
              <HubSpotForm />
            </div>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex items-center gap-3 border-t border-stone pt-5 text-sm text-muted"
            >
              <WhatsApp className="size-[18px] shrink-0 text-copper" />
              <span>
                Prefere o WhatsApp?{" "}
                <span className="font-medium text-navy underline underline-offset-2 transition-colors group-hover:text-copper-dark">
                  {a ? `Fale direto com ${a.firstName}` : "Fale com um especialista"}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
