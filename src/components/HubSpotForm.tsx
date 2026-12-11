import { hubspotForm } from "@/lib/site";

/**
 * Formulário de contato do HubSpot. O script (carregado uma vez no layout)
 * observa o DOM e monta o form em toda `.hs-form-frame`, inclusive nas que
 * aparecem depois de uma navegação client-side. O visual dos campos é
 * configurado no próprio HubSpot (o form roda dentro de um iframe).
 */
export function HubSpotForm() {
  return (
    <div
      className="hs-form-frame min-h-[420px]"
      data-region={hubspotForm.region}
      data-form-id={hubspotForm.formId}
      data-portal-id={hubspotForm.portalId}
    />
  );
}
