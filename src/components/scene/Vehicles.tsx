import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import styles from './Vehicles.module.css'

type VehicleProps = IllustrationProps & {
  /** Wheels turn and the body bounces. Move the vehicle itself with its container. */
  moving?: boolean
  /** Headlights on, for the pre-dawn scenes. */
  lights?: boolean
}

function Wheel({ x, y, r, moving }: { x: number; y: number; r: number; moving: boolean }) {
  const rim = r * 0.56
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={moving ? styles.spin : undefined}>
        <circle r={r} fill="#23262c" />
        <circle r={rim} fill="var(--il-steel)" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d={`M0 0 V${-rim + 1}`}
            transform={`rotate(${angle})`}
            stroke="var(--il-steel-dark)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
        <circle r={r * 0.18} fill="var(--il-steel-dark)" />
      </g>
    </g>
  )
}

function SmallBell({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-2" y="-1" width="4" height="4" rx="1" fill="var(--c-brass)" />
      <path
        d="M-4 3 H4 Q5 3 5.3 4 L7 12.5 Q7.4 14.5 5.4 14.5 H-5.4 Q-7.4 14.5 -7 12.5 L-5.3 4 Q-5 3 -4 3 Z"
        fill="var(--c-brass)"
      />
      <circle cx="0" cy="16.4" r="1.7" fill="var(--c-brass)" />
    </g>
  )
}

function Headlight({ x, y, lights }: { x: number; y: number; lights: boolean }) {
  return (
    <>
      {lights && (
        <circle
          className={styles.glow}
          cx={x + 4}
          cy={y + 3}
          r="12"
          fill="var(--c-brass-soft)"
          opacity="0.45"
          data-part="headlight-glow"
        />
      )}
      <rect x={x} y={y} width="8" height="7" rx="2" fill="var(--c-brass-soft)" />
    </>
  )
}

/** The chilled electric milk van, in the brand colours, facing right. */
export function MilkVan({ moving = false, lights = false, ...svgProps }: VehicleProps) {
  return (
    <SceneSvg viewBox="0 0 244 124" {...svgProps}>
      <ellipse cx="120" cy="119" rx="106" ry="4" fill="var(--il-shadow)" />
      <g className={moving ? styles.bounce : undefined}>
        {/* Chiller unit on the roof */}
        <rect x="36" y="8" width="64" height="12" rx="3" fill="var(--il-steel)" />
        <path
          d="M44 14 H92"
          stroke="var(--il-steel-dark)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        {/* Cargo box */}
        <rect x="8" y="18" width="154" height="78" rx="8" fill="var(--c-milk)" />
        <rect x="8" y="18" width="154" height="78" rx="8" fill="none" stroke="var(--c-line)" />
        <rect x="8" y="74" width="154" height="6" fill="var(--c-brass)" />
        <SmallBell x={24} y={34} scale={1.2} />
        <text x="38" y="46" className={styles.brand} fill="var(--c-night)">
          Hundred Bells
        </text>
        <text x="38" y="61" className={styles.small} fill="var(--c-ink-muted)">
          Fresh milk, chilled at 4°C
        </text>

        {/* Cab */}
        <path
          d="M162 30 H194 Q204 30 210 40 L226 64 Q232 70 232 80 V96 H162 Z"
          fill="var(--c-night)"
        />
        <path d="M170 38 H192 Q198 38 202 44 L214 62 H170 Z" fill="var(--c-sky)" opacity="0.9" />
        <path
          d="M178 40 L172 56"
          stroke="#fff"
          strokeWidth="2"
          opacity="0.5"
          strokeLinecap="round"
        />
        <path d="M168 66 V94" stroke="var(--c-night-raised)" strokeWidth="1.5" />
        <rect x="172" y="70" width="9" height="2.5" rx="1.2" fill="var(--il-steel)" />
        <text x="203" y="82" className={styles.badge} fill="var(--c-brass)">
          EV
        </text>
        <Headlight x={224} y={72} lights={lights} />

        <rect x="4" y="92" width="34" height="7" rx="3" fill="var(--il-steel-dark)" />
        <rect x="150" y="92" width="86" height="7" rx="3" fill="var(--il-steel-dark)" />
      </g>
      <Wheel x={50} y={101} r={17} moving={moving} />
      <Wheel x={198} y={101} r={17} moving={moving} />
    </SceneSvg>
  )
}

/** The feed truck bringing hay bales and feed sacks, facing right. */
export function FeedTruck({ moving = false, lights = false, ...svgProps }: VehicleProps) {
  return (
    <SceneSvg viewBox="0 0 262 132" {...svgProps}>
      <ellipse cx="130" cy="127" rx="116" ry="4" fill="var(--il-shadow)" />
      <g className={moving ? styles.bounce : undefined}>
        {/* Exhaust stack and puffs (runs on the farm's own biogas) */}
        <rect x="170" y="18" width="5" height="50" rx="2" fill="var(--il-steel-dark)" />
        {moving && (
          <g data-part="exhaust">
            {[0, 0.6, 1.2].map((offset) => (
              <circle
                key={offset}
                className={styles.puff}
                cx="172.5"
                cy="16"
                r="4"
                fill="#fff"
                style={{ animationDelay: `calc(var(--delay, 0s) - ${offset}s)` }}
              />
            ))}
          </g>
        )}

        <rect x="8" y="90" width="244" height="10" rx="3" fill="#3a3f46" />

        {/* Flatbed with its load */}
        <rect x="8" y="66" width="160" height="26" rx="3" fill="var(--il-wood)" />
        <path d="M8 74.5 H168 M8 83 H168" stroke="rgb(0 0 0 / 0.18)" strokeWidth="1.5" />
        {[14, 66, 118].map((x) => (
          <g key={x}>
            <rect x={x} y="38" width="48" height="28" rx="4" fill="var(--il-hay)" />
            <path
              d={`M${x} 47 H${x + 48} M${x} 57 H${x + 48}`}
              stroke="var(--il-hay-dark)"
              strokeWidth="1.6"
            />
          </g>
        ))}
        <rect x="28" y="12" width="48" height="26" rx="4" fill="var(--il-hay)" />
        <path d="M28 21 H76 M28 30 H76" stroke="var(--il-hay-dark)" strokeWidth="1.6" />
        <rect x="88" y="14" width="44" height="24" rx="10" fill="#ece5d2" />
        <rect x="88" y="22" width="44" height="7" fill="var(--c-pasture)" />

        {/* Cab */}
        <path
          d="M178 40 Q178 30 188 30 H222 Q230 30 234 38 L248 64 Q250 68 250 74 V96 H178 Z"
          fill="var(--c-pasture)"
        />
        <path d="M188 38 H220 Q225 38 228 44 L238 62 H188 Z" fill="var(--c-sky)" opacity="0.9" />
        <path
          d="M196 40 L190 56"
          stroke="#fff"
          strokeWidth="2"
          opacity="0.5"
          strokeLinecap="round"
        />
        <path d="M184 66 V94" stroke="var(--c-pasture-deep)" strokeWidth="1.5" />
        <SmallBell x={206} y={70} />
        <Headlight x={243} y={74} lights={lights} />
      </g>
      <Wheel x={44} y={109} r={18} moving={moving} />
      <Wheel x={98} y={109} r={18} moving={moving} />
      <Wheel x={220} y={109} r={18} moving={moving} />
    </SceneSvg>
  )
}
