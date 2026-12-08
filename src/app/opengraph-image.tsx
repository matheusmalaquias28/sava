import { ogHomePrint, ogSize } from "@/lib/og";

export const alt = "Savá Seguros, corretora de seguros empresariais em Vitória, ES";
export const size = ogSize;
export const contentType = "image/jpeg";

/** Imagem social padrão: print da hero da home (sem o menu), servido como JPEG. */
export default async function Image() {
  const jpg = await ogHomePrint();
  return new Response(new Uint8Array(jpg), {
    headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
