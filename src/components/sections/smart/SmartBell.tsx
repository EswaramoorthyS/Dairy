import { bellParts, type BellPart } from '@/data/smart'
import styles from './SmartBell.module.css'

/*
 * The collar is drawn as a ring around the neck (viewBox 400 x 360), with the
 * sensor pod on top and the brass bell hanging below. Each part's leader line runs
 * from the part to the diagram's edge, at the height of its label.
 */
const VIEW_H = 360

const anchors: Record<string, { x: number; y: number }> = {
  radio: { x: 176, y: 30 },
  solar: { x: 85, y: 75 },
  microphone: { x: 70, y: 155 },
  motion: { x: 230, y: 56 },
  temperature: { x: 315, y: 75 },
  bell: { x: 246, y: 262 },
}

function leaderPath(part: BellPart) {
  const anchor = anchors[part.id]
  const y = part.at * VIEW_H
  const elbowX = part.side === 'left' ? 24 : 376
  const edgeX = part.side === 'left' ? 0 : 400
  return `M${anchor.x} ${anchor.y} L${elbowX} ${y} H${edgeX}`
}

function PartList({ side }: { side: BellPart['side'] }) {
  return (
    <ul className={`${styles.parts} ${styles[side]}`}>
      {bellParts
        .filter((part) => part.side === side)
        .map((part) => (
          <li key={part.id} className={styles.part} style={{ top: `${part.at * 100}%` }}>
            <h3 className={styles.partName}>{part.name}</h3>
            <p className={styles.partText}>{part.text}</p>
          </li>
        ))}
    </ul>
  )
}

/** "Inside the smart bell": a labelled diagram of the sensor collar every cow wears. */
export function SmartBell() {
  return (
    <div className={styles.diagram}>
      <PartList side="left" />
      <svg
        className={styles.art}
        viewBox={`0 0 400 ${VIEW_H}`}
        aria-hidden="true"
        focusable="false"
      >
        {/* Radio signal rings */}
        {[0, 1, 2].map((ring) => (
          <circle
            key={ring}
            className={styles.signal}
            style={{ animationDelay: `${-ring * 0.8}s` }}
            cx="200"
            cy="44"
            r="14"
            fill="none"
            stroke="var(--c-sky)"
            strokeWidth="2"
          />
        ))}

        {/* Collar strap */}
        <ellipse cx="200" cy="120" rx="150" ry="70" fill="none" stroke="#4e2e18" strokeWidth="20" />
        <ellipse
          cx="200"
          cy="120"
          rx="150"
          ry="70"
          fill="none"
          stroke="var(--il-leather)"
          strokeWidth="14"
        />
        <ellipse
          cx="200"
          cy="120"
          rx="150"
          ry="70"
          fill="none"
          stroke="#8a5a36"
          strokeWidth="1.5"
          strokeDasharray="3 6"
        />

        {/* Solar strip on the strap */}
        <g transform="translate(85 75) rotate(-29)">
          <rect x="-24" y="-7" width="48" height="14" rx="2" fill="#2c3d6e" />
          {[-16, -8, 0, 8, 16].map((x) => (
            <path key={x} d={`M${x} -7 V7`} stroke="#5d74ad" strokeWidth="1" />
          ))}
        </g>

        {/* Temperature pad */}
        <circle
          cx="315"
          cy="75"
          r="9"
          fill="var(--il-steel-light)"
          stroke="var(--il-steel-dark)"
          strokeWidth="2"
        />
        <circle cx="315" cy="75" r="3" fill="var(--c-brass)" />

        {/* Chewing microphone */}
        <rect
          x="60"
          y="146"
          width="20"
          height="18"
          rx="9"
          fill="var(--il-steel)"
          stroke="var(--il-steel-dark)"
          strokeWidth="2"
        />
        {[151, 155, 159].map((y) => (
          <path key={y} d={`M65 ${y} H75`} stroke="var(--il-steel-dark)" strokeWidth="1.2" />
        ))}

        {/* Sensor pod with motion sensor and radio */}
        <rect
          x="166"
          y="38"
          width="68"
          height="36"
          rx="9"
          fill="var(--c-night-raised)"
          stroke="#3b4a7a"
          strokeWidth="2"
        />
        <rect x="178" y="48" width="30" height="16" rx="3" fill="#33437a" />
        <circle className={styles.led} cx="220" cy="56" r="3.5" fill="#8fd3a6" />

        {/* Bell hanging from the bottom of the collar */}
        <path d="M200 188 V204" stroke="var(--il-steel-dark)" strokeWidth="5" />
        <g transform="translate(200 196)">
          <g className={styles.bell}>
            <rect x="-14" y="2" width="28" height="18" rx="5" fill="#a87b22" />
            <path
              d="M-30 18 H30 Q37 18 39 25 L58 102 Q60 112 50 112 H-50 Q-60 112 -58 102 L-39 25 Q-37 18 -30 18 Z"
              fill="var(--c-brass)"
            />
            <path
              d="M-22 34 L-32 88"
              stroke="var(--c-brass-soft)"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.7"
            />
            <circle cx="0" cy="124" r="11" fill="var(--c-brass-soft)" />
          </g>
        </g>

        {/* Leader lines from each part to its label */}
        {bellParts.map((part) => (
          <g key={part.id} className={styles.leader}>
            <path
              d={leaderPath(part)}
              fill="none"
              stroke="var(--c-sky)"
              strokeWidth="1.2"
              opacity="0.55"
            />
            <circle cx={anchors[part.id].x} cy={anchors[part.id].y} r="3.5" fill="var(--c-sky)" />
          </g>
        ))}
      </svg>
      <PartList side="right" />
    </div>
  )
}
