import Image from "next/image";

/* O selo do Tud — o mesmo ícone que serve de favicon, aqui como avatar de quem
   fala numa conversa. Difere do TudMascot (corpo inteiro) pelo papel, não pela
   arte: mascote ilustra, avatar identifica o locutor.

   O arquivo é um quadrado opaco de ponta a ponta, sem os cantos arredondados do
   ícone original — quem arredonda é esta moldura. Arredondar nos dois lugares
   deixa um degrau serrilhado na borda, porque os dois raios nunca coincidem. */

type TudAvatarProps = {
  className?: string;
  /** Omitir deixa o avatar decorativo — use quando o texto ao lado já diz
   *  quem está falando. */
  title?: string;
};

export function TudAvatar({ className = "", title }: TudAvatarProps) {
  return (
    <span
      className={`inline-block overflow-hidden rounded-2xl border-[3px] border-ink shadow-[4px_4px_0_#4a3220] ${className}`}
    >
      <Image
        alt={title ?? ""}
        className="size-full"
        height={207}
        priority
        src="/mascote/tud-icone.webp"
        width={207}
      />
    </span>
  );
}
