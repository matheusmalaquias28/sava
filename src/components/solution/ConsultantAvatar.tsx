import Image from "next/image";
import { attendantFor, type Attendant } from "@/lib/team";

/** Foto redonda do responsável pelo ramo, com indicador verde de online. */
export function AttendantPhoto({
  attendant: a,
  size = 48,
  ring = "white",
}: {
  attendant: Attendant;
  size?: number;
  ring?: "white" | "navy" | "paper";
}) {
  const ringColor = ring === "navy" ? "ring-navy-deep" : ring === "paper" ? "ring-paper" : "ring-white";
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <span className={`block size-full overflow-hidden rounded-full ring-2 ${ring === "navy" ? "ring-white/80" : "ring-white"}`}>
        <Image
          src={a.photo}
          alt={`${a.name}, responsável por ${a.branch.toLowerCase()} na Savá`}
          width={size * 2}
          height={size * 2}
          style={a.focus ? { objectPosition: a.focus } : undefined}
          className="size-full object-cover"
        />
      </span>
      <span
        aria-label="Online"
        className={`absolute bottom-0 right-0 rounded-full bg-[#25d366] ring-2 ${ringColor}`}
        style={{ width: Math.max(10, size * 0.27), height: Math.max(10, size * 0.27) }}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-60 motion-reduce:hidden" />
      </span>
    </span>
  );
}

/** Avatar + nome do responsável pela solução, ao lado do botão de WhatsApp. */
export function ConsultantAvatar({ slug, tone = "dark" }: { slug: string; tone?: "dark" | "light" }) {
  const a = attendantFor(slug);
  return (
    <span className="flex items-center gap-3">
      <AttendantPhoto attendant={a} ring={tone === "dark" ? "navy" : "paper"} />
      <span className="leading-tight">
        <span className={`block text-[0.7rem] ${tone === "dark" ? "text-white/55" : "text-muted"}`}>Seu atendimento</span>
        <span className={`block font-head text-[0.95rem] ${tone === "dark" ? "text-white" : "text-ink"}`}>{a.name}</span>
      </span>
    </span>
  );
}
