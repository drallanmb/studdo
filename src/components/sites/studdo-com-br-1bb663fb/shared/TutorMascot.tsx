type TutorMascotProps = {
  className?: string;
  title?: string;
};

export function TutorMascot({
  className = "",
  title = "Lumi, a coruja tutora da Studdo",
}: TutorMascotProps) {
  return (
    <svg
      aria-label={title}
      className={className}
      role="img"
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M55 78 43 35l45 23c11-6 21-9 32-9s22 3 32 9l45-23-12 43c13 17 20 37 20 59 0 48-38 79-85 79s-85-31-85-79c0-22 7-42 20-59Z"
        fill="#F2C46B"
        stroke="#4A3220"
        strokeLinejoin="round"
        strokeWidth="7"
      />
      <path d="m70 65 50-30 50 30-50 25-50-25Z" fill="#6D4AFF" stroke="#4A3220" strokeLinejoin="round" strokeWidth="7" />
      <path d="M163 69v29" fill="none" stroke="#4A3220" strokeLinecap="round" strokeWidth="7" />
      <circle cx="163" cy="103" r="7" fill="#FF6B4A" stroke="#4A3220" strokeWidth="4" />
      <circle cx="86" cy="116" r="34" fill="#FFFCF4" stroke="#4A3220" strokeWidth="7" />
      <circle cx="154" cy="116" r="34" fill="#FFFCF4" stroke="#4A3220" strokeWidth="7" />
      <path d="M120 107v17" stroke="#4A3220" strokeWidth="7" />
      <circle cx="91" cy="119" r="8" fill="#4A3220" />
      <circle cx="149" cy="119" r="8" fill="#4A3220" />
      <path d="m120 133-13 13 13 8 13-8-13-13Z" fill="#FF6B4A" stroke="#4A3220" strokeLinejoin="round" strokeWidth="5" />
      <path d="M61 173c-20 2-33 16-37 38 19-11 35-12 52-5M179 173c20 2 33 16 37 38-19-11-35-12-52-5" fill="#FBE7C2" stroke="#4A3220" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" />
      <path d="M76 174c15-8 29-8 44 1 15-9 29-9 44-1v48c-15-7-29-7-44 1-15-8-29-8-44-1v-48Z" fill="#5BD6FF" stroke="#4A3220" strokeLinejoin="round" strokeWidth="7" />
      <path d="M120 175v48" stroke="#4A3220" strokeWidth="6" />
    </svg>
  );
}
