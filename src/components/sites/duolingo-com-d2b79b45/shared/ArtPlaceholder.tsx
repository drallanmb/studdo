type ArtPlaceholderProps = {
  label: string;
  className?: string;
  accent?: "coral" | "blue" | "purple" | "yellow";
};

const accents = {
  coral: "bg-coral",
  blue: "bg-sky-pop",
  purple: "bg-purple-pop",
  yellow: "bg-solar",
};

export function ArtPlaceholder({
  label,
  className = "",
  accent = "yellow",
}: ArtPlaceholderProps) {
  return (
    <div
      aria-label={`Espaço reservado para imagem: ${label}`}
      className={`group relative isolate grid min-h-64 place-items-center overflow-hidden rounded-[1.35rem] border-[3px] border-ink bg-white p-6 shadow-[7px_7px_0_#4a3220] ${className}`}
      role="img"
    >
      <div className={`absolute -right-8 -top-8 h-32 w-32 rotate-12 border-[3px] border-ink ${accents[accent]}`} />
      <div className="absolute bottom-5 left-5 h-5 w-5 border-b-[3px] border-l-[3px] border-ink" />
      <div className="absolute right-5 top-5 h-5 w-5 border-r-[3px] border-t-[3px] border-ink" />
      <div className="relative z-10 max-w-64 rotate-[-2deg] border-[3px] border-ink bg-solar-soft px-5 py-4 text-center font-black uppercase tracking-[0.12em] shadow-[4px_4px_0_#4a3220] transition-transform duration-200 group-hover:rotate-0 group-hover:scale-[1.03]">
        <span className="block text-xs text-muted-ink">inserir imagem</span>
        <span className="mt-1 block text-base text-ink">{label}</span>
      </div>
    </div>
  );
}
