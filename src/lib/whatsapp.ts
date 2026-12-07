import { whatsappLink } from "./site";
import { getSolution } from "./solutions";
import { contactForSolution } from "./team";

/** Link de WhatsApp para uma solução: responsável do ramo + mensagem com o nome do serviço. */
export function whatsappForSolution(slug: string) {
  return contactForSolution(slug).whatsapp;
}

/** Para botões globais (header, menu, botão flutuante): usa o serviço da página atual, se houver. */
export function whatsappForPath(pathname: string) {
  const slug = pathname.match(/^\/solucoes\/([^/?#]+)/)?.[1];
  return slug && getSolution(slug) ? whatsappForSolution(slug) : whatsappLink();
}
