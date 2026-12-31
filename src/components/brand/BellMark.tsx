type BellMarkProps = {
  className?: string
  /** Colour of the collar strap. Defaults to the morning sky colour. */
  strapColor?: string
}

/** The Hundred Bells cowbell mark. Decorative: pair it with visible text. */
export function BellMark({ className, strapColor = 'var(--c-sky)' }: BellMarkProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        d="M5 7.5 Q16 1.5 27 7.5"
        fill="none"
        stroke={strapColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="13.6" y="4.9" width="4.8" height="3.8" rx="1.1" fill="var(--c-brass)" />
      <path
        d="M11.6 8.5 H20.4 Q21.5 8.5 21.8 9.6 L24.9 22.3 Q25.2 23.9 23.6 23.9 H8.4 Q6.8 23.9 7.1 22.3 L10.2 9.6 Q10.5 8.5 11.6 8.5 Z"
        fill="var(--c-brass)"
      />
      <path
        d="M12.6 11.2 L10.9 19.6"
        stroke="var(--c-brass-soft)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="16" cy="26.6" r="2.3" fill="var(--c-brass-soft)" />
    </svg>
  )
}
