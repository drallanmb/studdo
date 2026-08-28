import Image from "next/image";

/* O Tud, o leão tutor (design.md §11). A arte aprovada é raster — não existe
   versão vetorial dele, e é por isso que aqui não há viewBox nem stroke-width.

   É o único mascote do produto: home e tutor renderizam este mesmo componente,
   apontando para o mesmo arquivo. O TutorMascot (a coruja Lumi) ficou órfão. */

type TudMascotProps = {
  className?: string;
  /** Omitir deixa a ilustração decorativa — use quando o texto ao lado já
   *  diz quem está falando. */
  title?: string;
};

export function TudMascot({ className = "", title }: TudMascotProps) {
  return (
    <Image
      alt={title ?? ""}
      className={`h-auto ${className}`}
      height={384}
      priority
      src="/mascote/objetos/web/tud.webp"
      width={312}
    />
  );
}
