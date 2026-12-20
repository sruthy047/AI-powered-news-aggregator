interface BrandLogoProps {
  tone?: 'dark' | 'light';
}

export function BrandLogo({ tone = 'dark' }: BrandLogoProps) {
  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="6"
          fill={isLight ? '#112540' : '#0B192C'}
          stroke={isLight ? 'rgba(255,255,255,0.2)' : 'rgba(11,25,44,0.12)'}
          strokeWidth="1"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="10"
          ry="4.2"
          transform="rotate(-32 16 16)"
          stroke={isLight ? '#4C94FF' : '#4C94FF'}
          strokeWidth="1.5"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="10"
          ry="4.2"
          transform="rotate(32 16 16)"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.25"
        />
        <path
          d="M16 11.8L17.35 14.65L20.2 16L17.35 17.35L16 20.2L14.65 17.35L11.8 16L14.65 14.65L16 11.8Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className={`text-[15px] font-bold tracking-[0.14em] uppercase ${
          isLight ? 'text-white' : 'text-[#0B192C]'
        }`}
      >
        Science Today
      </span>
    </span>
  );
}
