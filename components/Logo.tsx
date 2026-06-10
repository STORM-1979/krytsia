/* Original KRYTSIA wordmark — an angular forged-blade mark + type. */
export default function Logo({ className = '', height = 30 }: { className?: string; height?: number }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, height }} aria-label="Krytsia">
      <svg height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flex: 'none' }} aria-hidden>
        <rect x="1.5" y="1.5" width="37" height="37" rx="9" stroke="currentColor" strokeWidth="2.4" />
        {/* forged blade: a sharp edge sweeping up-right */}
        <path d="M11 27.5 L24 8.5 L27.5 13 L18 27.5 Z" fill="var(--red)" />
        <path d="M20.5 27.5 L29 15 L31 24 L27 27.5 Z" fill="currentColor" />
      </svg>
      <svg height={height * 0.62} viewBox="0 0 220 34" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flex: 'none' }} aria-hidden>
        <text x="0" y="27" fontFamily="var(--font-sans), Montserrat, sans-serif" fontSize="30" fontWeight="800" letterSpacing="1.5" fill="currentColor">KRYTSIA</text>
      </svg>
    </span>
  );
}
