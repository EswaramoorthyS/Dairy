import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import { useSvgId } from './useSvgId'
import styles from './Milk.module.css'

/** Steel milk can, drawn around its handle at 0,0 (about 20 wide, 42 tall). */
export function MilkCanShape() {
  return (
    <>
      <path
        d="M-6 3 Q0 -3 6 3"
        fill="none"
        stroke="var(--il-steel-dark)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="-6" y="2" width="12" height="4" rx="1.5" fill="var(--il-steel-dark)" />
      <rect x="-5" y="6" width="10" height="5" fill="var(--il-steel)" />
      <path
        d="M-5 11 L-10 17 V36 Q-10 39 -7 39 H7 Q10 39 10 36 V17 L5 11 Z"
        fill="var(--il-steel)"
      />
      <rect x="-10" y="24" width="20" height="2.5" fill="var(--il-steel-dark)" />
      <rect x="-7" y="18" width="2.5" height="16" rx="1.2" fill="var(--il-steel-light)" />
    </>
  )
}

/** A steel milk can standing on the ground. */
export function MilkCan(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="-14 -6 28 48" {...props}>
      <ellipse cx="0" cy="39.5" rx="12" ry="1.8" fill="var(--il-shadow)" />
      <MilkCanShape />
    </SceneSvg>
  )
}

export type MilkVariant = 'full-cream' | 'toned' | 'a2' | 'skimmed'

const variants: Record<MilkVariant, { label: string; band: string; text: string }> = {
  'full-cream': { label: 'Full cream', band: 'var(--c-brass)', text: 'var(--c-ink)' },
  toned: { label: 'Toned', band: '#3f7aa3', text: 'var(--c-milk)' },
  a2: { label: 'A2 milk', band: 'var(--c-pasture)', text: 'var(--c-milk)' },
  skimmed: { label: 'Skimmed', band: 'var(--c-sky)', text: 'var(--c-night)' },
}

/** Zig-zag heat-seal edge across the top or bottom of the pouch. */
function sealPath(y: number, direction: 1 | -1) {
  let d = `M16 ${y}`
  for (let x = 16; x < 84; x += 4) {
    d += ` L${x + 2} ${y - 4 * direction} L${x + 4} ${y}`
  }
  return `${d} V${y + 8 * direction} H16 Z`
}

const POUCH = 'M16 18 H84 C92 40 92 100 84 124 H16 C8 100 8 40 16 18 Z'

type MilkPacketProps = IllustrationProps & {
  variant?: MilkVariant
  volume?: string
  /** Gentle floating sway, for product showcases. */
  float?: boolean
}

/** A Hundred Bells milk pouch, coloured by milk type. */
export function MilkPacket({
  variant = 'full-cream',
  volume = '500 ml',
  float = false,
  ...svgProps
}: MilkPacketProps) {
  const v = variants[variant]
  const shineId = useSvgId('pouch-shine')
  const clipId = useSvgId('pouch-clip')

  return (
    <SceneSvg viewBox="0 0 100 140" {...svgProps}>
      <defs>
        <linearGradient id={shineId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#dfe6ea" />
          <stop offset="0.35" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f3f6f8" />
          <stop offset="1" stopColor="#d9e1e6" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d={POUCH} />
        </clipPath>
      </defs>
      <g className={float ? styles.float : undefined}>
        <path d={sealPath(18, 1)} fill="#eef2f4" />
        <path d={POUCH} fill={`url(#${shineId})`} />
        <rect
          x="0"
          y="74"
          width="100"
          height="26"
          fill={v.band}
          clipPath={`url(#${clipId})`}
          data-part="band"
        />
        <g transform="translate(50 28) scale(1.3)">
          <rect x="-2" y="-1" width="4" height="4" rx="1" fill="var(--c-brass)" />
          <path
            d="M-4 3 H4 Q5 3 5.3 4 L7 12.5 Q7.4 14.5 5.4 14.5 H-5.4 Q-7.4 14.5 -7 12.5 L-5.3 4 Q-5 3 -4 3 Z"
            fill="var(--c-brass)"
          />
          <circle cx="0" cy="16.4" r="1.7" fill="var(--c-brass)" />
        </g>
        <text x="50" y="62" textAnchor="middle" className={styles.brand} fill="var(--c-night)">
          Hundred Bells
        </text>
        <text x="50" y="91" textAnchor="middle" className={styles.variant} fill={v.text}>
          {v.label}
        </text>
        <text
          x="50"
          y="114"
          textAnchor="middle"
          className={styles.volume}
          fill="var(--c-ink-muted)"
        >
          {volume}
        </text>
        <path
          d="M19 30 C15.5 52 15.5 92 19 114"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path d={sealPath(124, -1)} fill="#eef2f4" />
      </g>
    </SceneSvg>
  )
}
