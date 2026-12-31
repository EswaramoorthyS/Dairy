import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import { useSvgId } from './useSvgId'
import styles from './Plant.module.css'

/**
 * Steel bulk chilling tank (viewBox 240 x 150, ground at y = 146), with its
 * temperature display and a little cold air drifting off the top.
 */
export function BulkTank(props: IllustrationProps) {
  const bodyId = useSvgId('tank-body')
  return (
    <SceneSvg viewBox="0 0 240 150" {...props}>
      <defs>
        <linearGradient id={bodyId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6f8fa" />
          <stop offset="0.45" stopColor="var(--il-steel-light)" />
          <stop offset="1" stopColor="var(--il-steel)" />
        </linearGradient>
      </defs>
      <ellipse cx="118" cy="146" rx="100" ry="3" fill="var(--il-shadow)" />

      {/* Milk comes in from the milking hall through this pipe */}
      <path d="M0 100 H26" stroke="var(--il-steel-dark)" strokeWidth="6" />
      <path
        className={styles.flow}
        d="M0 100 H26"
        stroke="var(--c-milk)"
        strokeWidth="2"
        strokeDasharray="4 6"
      />

      {[44, 76, 160, 192].map((x) => (
        <rect key={x} x={x} y="112" width="7" height="34" fill="var(--il-steel-dark)" />
      ))}
      <rect x="22" y="34" width="196" height="86" rx="43" fill={`url(#${bodyId})`} />
      <rect
        x="22"
        y="34"
        width="196"
        height="86"
        rx="43"
        fill="none"
        stroke="var(--il-steel-dark)"
        strokeWidth="2"
      />
      <path d="M60 46 H180" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      {[90, 150].map((x) => (
        <path key={x} d={`M${x} 35 V119`} stroke="var(--il-steel)" strokeWidth="2" />
      ))}

      {/* Stirrer motor on top */}
      <rect x="106" y="18" width="28" height="18" rx="3" fill="var(--il-steel-dark)" />
      <rect x="112" y="12" width="16" height="7" rx="2" fill="var(--il-steel)" />

      {/* Temperature display */}
      <rect x="160" y="58" width="50" height="30" rx="5" fill="var(--c-night)" />
      <text
        x="185"
        y="78"
        textAnchor="middle"
        className={styles.reading}
        fill="var(--c-brass-soft)"
      >
        3.8°C
      </text>
      <circle className={styles.led} cx="204" cy="63" r="2" fill="var(--c-brass)" />

      {/* Outlet valve */}
      <rect x="114" y="118" width="12" height="10" fill="var(--il-steel-dark)" />
      <circle
        cx="120"
        cy="132"
        r="5"
        fill="var(--il-steel)"
        stroke="var(--il-steel-dark)"
        strokeWidth="2"
      />

      {/* Cold air */}
      {[70, 118, 166].map((x, index) => (
        <path
          key={x}
          className={styles.chill}
          style={{ animationDelay: `calc(var(--delay, 0s) - ${index * 1.1}s)` }}
          d={`M${x} 28 q-5 -6 0 -12 q5 -6 0 -12`}
          fill="none"
          stroke="var(--c-sky)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
    </SceneSvg>
  )
}

/**
 * The milk lab bench (viewBox 240 x 150, ground at y = 146): a rack of samples and
 * the analyser that checks fat, protein, freshness and antibiotics.
 */
export function LabBench(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 240 150" {...props}>
      <ellipse cx="120" cy="146" rx="104" ry="3" fill="var(--il-shadow)" />

      {/* Bench and cupboards */}
      <rect x="16" y="98" width="208" height="48" rx="3" fill="var(--il-steel-light)" />
      {[18, 88, 158].map((x) => (
        <g key={x}>
          <rect
            x={x + 4}
            y="106"
            width="58"
            height="36"
            rx="2"
            fill="#fbfcfd"
            stroke="var(--il-steel)"
          />
          <rect x={x + 26} y="110" width="14" height="3" rx="1.5" fill="var(--il-steel-dark)" />
        </g>
      ))}
      <rect x="10" y="92" width="220" height="8" rx="2" fill="var(--il-steel-dark)" />

      {/* Rack of milk samples */}
      <rect x="28" y="78" width="78" height="14" rx="2" fill="var(--il-wood)" />
      {[0, 1, 2, 3, 4].map((index) => {
        const x = 34 + index * 14
        return (
          <g key={index}>
            <rect
              x={x}
              y="48"
              width="9"
              height="38"
              rx="4.5"
              fill="#fff"
              stroke="var(--il-steel)"
            />
            <rect x={x + 1} y="62" width="7" height="23" rx="3.5" fill="#f6f1e2" />
          </g>
        )
      })}
      <rect x="28" y="70" width="78" height="5" rx="1" fill="var(--il-wood)" />

      {/* Analyser with its result screen */}
      <rect
        x="124"
        y="40"
        width="88"
        height="52"
        rx="6"
        fill="#fbfbf8"
        stroke="var(--il-steel)"
        strokeWidth="2"
      />
      <rect x="132" y="47" width="52" height="34" rx="3" fill="var(--c-night)" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect
            x="137"
            y={53 + row * 9}
            width="22"
            height="4"
            rx="2"
            fill="var(--c-sky)"
            opacity="0.5"
          />
          <rect
            className={styles.bar}
            style={{ animationDelay: `calc(var(--delay, 0s) - ${row * 0.4}s)` }}
            x="137"
            y={53 + row * 9}
            width={[16, 20, 12][row]}
            height="4"
            rx="2"
            fill="var(--c-brass-soft)"
          />
        </g>
      ))}
      <path
        d="M165 64 l5 5 l9 -11"
        fill="none"
        stroke="#8fd3a6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="198" cy="54" r="5" fill="var(--il-steel-light)" stroke="var(--il-steel-dark)" />
      <circle className={styles.led} cx="198" cy="72" r="2.5" fill="var(--c-brass)" />
      <rect x="190" y="80" width="16" height="6" rx="2" fill="var(--il-steel)" />

      {/* Sample cup waiting to go in */}
      <path d="M110 92 L113 78 H125 L128 92 Z" fill="#fff" stroke="var(--il-steel)" />
    </SceneSvg>
  )
}
