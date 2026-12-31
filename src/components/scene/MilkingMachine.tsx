import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import { useSvgId } from './useSvgId'
import styles from './MilkingMachine.module.css'

/**
 * A milking unit (viewBox 160 x 170, ground at y = 166).
 * Milk runs from the teat cups (left) through the tube into the glass jar,
 * then up the milk line (right) to the chiller. The pulsator's LED blinks and
 * its screen shows the flow.
 */
export function MilkingMachine(props: IllustrationProps) {
  const jarId = useSvgId('jar')

  return (
    <SceneSvg viewBox="0 0 160 170" {...props}>
      <defs>
        <clipPath id={jarId}>
          <rect x="54" y="74" width="52" height="66" rx="10" />
        </clipPath>
      </defs>

      <ellipse cx="80" cy="166" rx="46" ry="3" fill="var(--il-shadow)" />
      <rect x="46" y="156" width="68" height="10" rx="3" fill="var(--il-steel-dark)" />
      <rect x="76" y="24" width="8" height="134" fill="var(--il-steel)" />

      {/* Milk line up to the chiller */}
      <path
        d="M104 42 H138 Q150 42 150 30 V0"
        fill="none"
        stroke="var(--il-steel)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        className={styles.flowOut}
        d="M104 42 H138 Q150 42 150 30 V0"
        fill="none"
        stroke="var(--c-milk)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="4 8"
      />

      {/* Pulsator with status screen and LED */}
      <rect x="56" y="28" width="48" height="28" rx="6" fill="var(--c-night)" />
      <rect x="61" y="33" width="26" height="18" rx="2" fill="var(--c-night-raised)" />
      {[65, 71, 77, 83].map((x, index) => (
        <rect
          key={x}
          className={styles.bar}
          x={x - 2}
          y="36"
          width="4"
          height="12"
          rx="1"
          fill="var(--c-sky)"
          style={{ animationDelay: `calc(var(--delay, 0s) - ${index * 0.18}s)` }}
        />
      ))}
      <circle className={styles.led} cx="96" cy="41" r="3.2" fill="var(--c-brass)" />

      {/* Glass jar filling with milk */}
      <rect x="48" y="66" width="64" height="10" rx="4" fill="var(--il-steel-dark)" />
      <rect x="52" y="72" width="56" height="70" rx="12" fill="var(--c-sky)" opacity="0.45" />
      <g clipPath={`url(#${jarId})`}>
        <rect className={styles.milk} x="52" y="94" width="56" height="48" fill="var(--c-milk)" />
      </g>
      <rect
        x="52"
        y="72"
        width="56"
        height="70"
        rx="12"
        fill="none"
        stroke="var(--il-steel-dark)"
        strokeWidth="2"
      />
      <path
        d="M100 90 H106 M100 104 H106 M100 118 H106 M100 132 H106"
        stroke="var(--il-steel-dark)"
        strokeWidth="1.5"
      />
      <path d="M60 80 V132" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />

      {/* Milk tube from the teat cups into the jar */}
      <path
        d="M52 100 C34 100 32 120 22 124"
        fill="none"
        stroke="#d6dee3"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        className={styles.flowIn}
        d="M52 100 C34 100 32 120 22 124"
        fill="none"
        stroke="var(--c-milk)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="4 8"
      />

      {/* Cluster: claw with four teat cups */}
      <g data-part="teat-cups">
        {[8, 14, 22, 28].map((x, index) => (
          <g key={x}>
            <path
              d={`M${x + 2.5} 122 Q${x + 2.5} 126 18 128`}
              stroke="var(--il-steel-dark)"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x={x}
              y={index === 0 || index === 3 ? 104 : 101}
              width="5"
              height={index === 0 || index === 3 ? 19 : 22}
              rx="2.5"
              fill="var(--il-steel-dark)"
            />
          </g>
        ))}
        <ellipse cx="18" cy="129" rx="9" ry="6" fill="var(--il-steel)" />
      </g>
    </SceneSvg>
  )
}
