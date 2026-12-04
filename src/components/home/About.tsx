import Image from "next/image";
import { Label } from "../Button";

export function About() {
  return (
    <section id="sobre" className="scroll-mt-24 py-16 md:py-24">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/socios.webp" alt="Sócios da Savá Seguros reunidos no escritório" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <div data-reveal>
              <Label>Quem somos</Label>
            </div>
            <h2 data-reveal data-delay="0.05" className="mt-5 text-[2rem] leading-[1.12] md:text-[2.9rem]">
              Duas décadas de mercado a serviço da sua empresa
            </h2>
            <div data-reveal data-delay="0.1" className="mt-6 space-y-4 leading-relaxed text-muted">
              <p>
                A Savá Seguros nasceu da experiência de mais de vinte anos de seus sócios no mercado de
                seguros e da convicção de que empresas merecem mais do que um corretor: merecem um
                parceiro estratégico.
              </p>
              <p>
                Com sede em Vitória, atendemos grandes empresas do Espírito Santo como um family office
                corporativo. Assim como no xadrez, cada movimento é pensado com antecedência para proteger
                o que você construiu e abrir caminho para o próximo passo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
