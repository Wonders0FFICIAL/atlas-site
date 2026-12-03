export default function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="7" fill="#4D8DFF" />
      <circle cx="12" cy="12" r="6.5" stroke="#0A0A0C" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="2.8" ry="6.5" stroke="#0A0A0C" strokeWidth="1.4" />
      <path d="M5.5 12h13" stroke="#0A0A0C" strokeWidth="1.4" />
    </svg>
  );
}
