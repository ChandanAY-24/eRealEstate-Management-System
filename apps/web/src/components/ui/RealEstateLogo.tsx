interface RealEstateLogoProps {
  className?: string
}

export function RealEstateLogo({ className = 'h-5 w-5' }: RealEstateLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Architectural roofline + twin tower silhouette */}
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M9.5 20v-5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V20" />
      <path d="M9 9.5h6" />
    </svg>
  )
}
