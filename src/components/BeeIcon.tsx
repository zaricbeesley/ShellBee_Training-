const BeeIcon = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="3" fill="none" />
    {/* Bee body */}
    <ellipse cx="50" cy="45" rx="12" ry="16" fill="currentColor" opacity="0.9" />
    {/* Stripes */}
    <rect x="38" y="38" width="24" height="3" rx="1.5" fill="hsl(220, 10%, 18%)" />
    <rect x="38" y="44" width="24" height="3" rx="1.5" fill="hsl(220, 10%, 18%)" />
    <rect x="38" y="50" width="24" height="3" rx="1.5" fill="hsl(220, 10%, 18%)" />
    {/* Wings */}
    <ellipse cx="38" cy="35" rx="10" ry="7" fill="currentColor" opacity="0.5" transform="rotate(-20 38 35)" />
    <ellipse cx="62" cy="35" rx="10" ry="7" fill="currentColor" opacity="0.5" transform="rotate(20 62 35)" />
    {/* Stinger trail / figure 8 */}
    <path d="M42 62 C42 68, 50 72, 50 66 C50 72, 58 68, 58 62" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
);

export default BeeIcon;
