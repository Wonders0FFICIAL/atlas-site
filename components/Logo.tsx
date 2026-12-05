export default function Logo({ size = 26, inverted = false }: { size?: number; inverted?: boolean }) {
  const glyph = inverted ? "#0A0A0C" : "#FFFFFF";
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="16" cy="16" r="16" fill="#4D8DFF" />
      <path d="M8.5 23.5 16 8l7.5 15.5" stroke={glyph} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" className="transition-[stroke] duration-300" />
      <rect x="13.6" y="18.2" width="4.8" height="4.8" rx="1.3" fill={glyph} className="transition-[fill] duration-300" />
    </svg>
  );
}
