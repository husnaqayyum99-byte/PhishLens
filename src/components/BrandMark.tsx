interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#0B1B36" />
      <circle cx="16.5" cy="16.5" r="8.25" stroke="#2DD4BF" strokeWidth="2.2" />
      <path
        d="M13 16.6L15.4 19L20.2 14.2"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 22.5L27.5 27.5"
        stroke="#2DD4BF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
