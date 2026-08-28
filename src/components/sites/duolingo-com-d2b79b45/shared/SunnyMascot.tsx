type SunnyMascotProps = {
  className?: string;
  compact?: boolean;
};

export function SunnyMascot({ className = "", compact = false }: SunnyMascotProps) {
  return (
    <svg
      aria-label="Sunny, mascote solar amarelo com óculos quadrados"
      className={className}
      role="img"
      viewBox="0 0 360 360"
    >
      <g style={{ animation: compact ? undefined : "sd-float 3.8s ease-in-out infinite" }}>
        <path d="M180 25 202 73 250 50 246 103 300 104 269 148 319 170 269 193 300 238 246 237 250 291 202 268 180 317 157 268 109 291 114 237 60 238 91 193 41 170 91 148 60 104 114 103 109 50 157 73Z" fill="#F2C46B" stroke="#4A3220" strokeWidth="8" strokeLinejoin="round" />
        <circle cx="180" cy="171" r="101" fill="#FFE86A" stroke="#4A3220" strokeWidth="8" />
        <g style={{ transformOrigin: "180px 145px", animation: "sd-blink 5s infinite" }}>
          <rect x="102" y="112" width="66" height="59" rx="14" fill="#FFF" stroke="#4A3220" strokeWidth="8" />
          <rect x="192" y="112" width="66" height="59" rx="14" fill="#FFF" stroke="#4A3220" strokeWidth="8" />
          <path d="M168 137h24" stroke="#4A3220" strokeWidth="8" />
          <circle cx="137" cy="143" r="11" fill="#4A3220" />
          <circle cx="224" cy="143" r="11" fill="#4A3220" />
        </g>
        <path d="M127 202c29 31 77 31 106 0" fill="none" stroke="#4A3220" strokeLinecap="round" strokeWidth="10" />
        <path d="M82 269c-26 12-43 34-49 66M278 269c26 12 43 34 49 66" fill="none" stroke="#4A3220" strokeLinecap="round" strokeWidth="10" />
      </g>
    </svg>
  );
}
