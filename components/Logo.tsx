export default function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="7" fill="#4D8DFF" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill="#0A0A0C" />
      <circle cx="5.5" cy="12" r="1.6" fill="#0A0A0C" />
      <circle cx="18.5" cy="12" r="1.6" fill="#0A0A0C" />
      <path d="M7 12h2M15 12h2" stroke="#0A0A0C" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
