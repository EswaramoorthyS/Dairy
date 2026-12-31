import { useState } from 'react'
import { useSvgId } from '@/components/scene/useSvgId'
import { farmPlaces } from '@/data/farm'
import styles from './FarmMap.module.css'

const MAP_W = 800
const MAP_H = 500

/** "The land from above": an aerial farm map with a pin for each place, and its details beside it. */
export function FarmMap() {
  const [selectedId, setSelectedId] = useState(farmPlaces[0].id)
  const selected = farmPlaces.find((place) => place.id === selectedId) ?? farmPlaces[0]

  return (
    <div className={styles.layout}>
      <div className={styles.map}>
        <AerialFarm />
        <div className={styles.pins} role="group" aria-label="Places on the farm map">
          {farmPlaces.map((place) => (
            <button
              key={place.id}
              type="button"
              className={styles.pin}
              style={{ left: `${(place.x / MAP_W) * 100}%`, top: `${(place.y / MAP_H) * 100}%` }}
              aria-pressed={place.id === selectedId}
              onClick={() => setSelectedId(place.id)}
            >
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.pinLabel}>{place.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.panel} aria-live="polite">
        <h3 className={styles.placeName}>{selected.name}</h3>
        <p className={styles.placeText}>{selected.text}</p>
        <ul className={styles.facts}>
          {selected.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** A cow seen from above, facing right. */
function TopCow({
  x,
  y,
  angle,
  patches = true,
}: {
  x: number
  y: number
  angle: number
  patches?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <ellipse rx="8" ry="4" fill="var(--il-cow-white)" />
      <circle cx="8.5" r="2.6" fill="var(--il-cow-white)" />
      {patches && <ellipse cx="-1.5" cy="-1" rx="3" ry="1.8" fill="var(--il-cow-black)" />}
      {patches && <ellipse cx="4" cy="1.6" rx="1.6" ry="1.2" fill="var(--il-cow-black)" />}
    </g>
  )
}

function TreeTop({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x + 2} cy={y + 3} r={r} fill="rgb(20 50 30 / 0.18)" />
      <circle cx={x} cy={y} r={r} fill="#3f7b4d" />
      <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.5} fill="#5a9a62" />
    </g>
  )
}

function AerialFarm() {
  const rowsId = useSvgId('crop-rows')
  const solarId = useSvgId('solar-cells')

  const trees: Array<[number, number, number]> = [
    [276, 40, 13],
    [282, 100, 11],
    [520, 40, 12],
    [540, 110, 10],
    [24, 220, 12],
    [60, 286, 10],
    [272, 300, 12],
    [268, 448, 13],
    [580, 470, 11],
    [760, 470, 12],
    [784, 330, 10],
    [620, 340, 13],
    [700, 350, 12],
    [540, 452, 10],
  ]

  const cows: Array<[number, number, number, boolean?]> = [
    [600, 378, 20],
    [632, 398, -15],
    [612, 428, 160, false],
    [700, 384, 200],
    [728, 430, 40],
    [690, 450, -30, false],
    [748, 396, 175],
    [650, 456, 90],
  ]

  return (
    <svg
      className={styles.art}
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={rowsId} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 5 H10" stroke="rgb(0 0 0 / 0.12)" strokeWidth="2" />
        </pattern>
        <pattern id={solarId} width="14" height="10" patternUnits="userSpaceOnUse">
          <rect width="14" height="10" fill="#2c3d6e" />
          <path d="M0 0 H14 M0 0 V10" stroke="#5d74ad" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width={MAP_W} height={MAP_H} rx="22" fill="#a9cb8c" />
      <rect
        x="8"
        y="8"
        width={MAP_W - 16}
        height={MAP_H - 16}
        rx="18"
        fill="none"
        stroke="#7c9c64"
        strokeWidth="2"
        strokeDasharray="6 6"
      />

      {/* Fodder fields: maize, lucerne and napier grass, with crop rows */}
      <rect x="24" y="24" width="236" height="164" rx="8" fill="#d8c56c" />
      <rect x="24" y="24" width="236" height="164" rx="8" fill={`url(#${rowsId})`} />
      <rect x="560" y="24" width="216" height="146" rx="8" fill="#87ba60" />
      <rect x="560" y="24" width="216" height="146" rx="8" fill={`url(#${rowsId})`} />
      <rect x="24" y="306" width="228" height="170" rx="8" fill="#5f9852" />
      <rect x="24" y="306" width="228" height="170" rx="8" fill={`url(#${rowsId})`} />

      {/* Grazing pasture */}
      <rect x="560" y="330" width="216" height="146" rx="12" fill="#b9d995" />

      {/* Farm road from the gate to the yard */}
      <path
        d="M400 500 V420 Q400 392 420 388 H530 M400 420 H290 V170"
        fill="none"
        stroke="#e9dfc6"
        strokeWidth="14"
        strokeLinejoin="round"
      />

      {/* Yard */}
      <rect x="282" y="150" width="262" height="230" rx="10" fill="#e1e5e0" />

      {/* Barns: tin roofs with solar panels on the south half */}
      {[168, 220].map((y) => (
        <g key={y}>
          <rect x="298" y={y} width="130" height="42" rx="3" fill="var(--il-steel)" />
          <rect x="298" y={y + 21} width="130" height="21" rx="3" fill={`url(#${solarId})`} />
          <path d={`M298 ${y + 21} H428`} stroke="var(--il-steel-dark)" strokeWidth="2" />
        </g>
      ))}

      {/* Milking hall and the steel pipe to the dairy plant */}
      <rect x="446" y="166" width="78" height="56" rx="3" fill="var(--il-cow-red)" />
      <path d="M446 194 H524" stroke="var(--il-cow-red-shade)" strokeWidth="2" />
      <path d="M486 222 V250" stroke="var(--il-steel-dark)" strokeWidth="4" />
      <rect
        x="446"
        y="250"
        width="84"
        height="66"
        rx="3"
        fill="#f3f6f8"
        stroke="var(--il-steel-dark)"
        strokeWidth="2"
      />
      <rect x="456" y="260" width="64" height="20" fill={`url(#${solarId})`} />
      {[266, 298].map((cy) => (
        <g key={cy}>
          <circle
            cx="546"
            cy={cy}
            r="12"
            fill="var(--il-steel-light)"
            stroke="var(--il-steel-dark)"
            strokeWidth="2"
          />
          <circle cx="546" cy={cy} r="4" fill="var(--il-steel)" />
        </g>
      ))}

      {/* Feed store and vet room */}
      <rect x="298" y="278" width="58" height="32" rx="3" fill="var(--il-hay)" />
      <rect
        x="366"
        y="278"
        width="46"
        height="32"
        rx="3"
        fill="#fbfbf8"
        stroke="var(--il-steel)"
        strokeWidth="2"
      />
      <path d="M389 287 V301 M382 294 H396" stroke="var(--c-pasture)" strokeWidth="4" />

      {/* Biogas digester dome and gas holder */}
      <circle cx="336" cy="352" r="22" fill="#6d8e4c" stroke="#557238" strokeWidth="3" />
      <circle cx="330" cy="346" r="7" fill="#83a660" />
      <circle
        cx="376"
        cy="356"
        r="10"
        fill="var(--il-steel)"
        stroke="var(--il-steel-dark)"
        strokeWidth="2"
      />

      {/* Drinking pond and reed-bed pond */}
      <path
        d="M146 238 C150 212 196 204 228 214 C258 224 256 262 232 274 C204 288 152 284 146 238 Z"
        fill="var(--il-water)"
      />
      <ellipse
        className={styles.ripple}
        cx="196"
        cy="246"
        rx="18"
        ry="8"
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
      />
      <path
        d="M592 288 C600 266 660 262 712 270 C744 276 744 302 712 310 C660 320 596 314 592 288 Z"
        fill="var(--il-water-deep)"
      />
      {[604, 622, 700, 724, 648].map((x, index) => (
        <path
          key={x}
          d={`M${x} ${300 + (index % 2) * 6} l-3 -10 M${x} ${300 + (index % 2) * 6} l0 -12 M${x} ${300 + (index % 2) * 6} l3 -10`}
          stroke="#3f7b4d"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}

      {/* Solar field */}
      {[188, 212, 236].map((y) => (
        <rect key={y} x="590" y={y} width="160" height="16" rx="2" fill={`url(#${solarId})`} />
      ))}

      {/* Wind turbine, seen from above */}
      <g transform="translate(772 262)">
        <g className={styles.rotor}>
          {[0, 120, 240].map((angle) => (
            <path
              key={angle}
              d="M0 0 L-2 -20 L2 -20 Z"
              transform={`rotate(${angle})`}
              fill="#fbfbf8"
            />
          ))}
        </g>
        <circle r="3.5" fill="var(--il-steel-dark)" />
      </g>

      {/* Farm shop by the gate */}
      <rect x="430" y="420" width="70" height="36" rx="3" fill="var(--c-brass)" />
      <path d="M430 438 H500" stroke="#a87b22" strokeWidth="2" />
      <rect x="388" y="486" width="24" height="8" rx="2" fill="var(--c-night)" />

      {trees.map(([x, y, r]) => (
        <TreeTop key={`${x}-${y}`} x={x} y={y} r={r} />
      ))}
      {cows.map(([x, y, angle, patches]) => (
        <TopCow key={`${x}-${y}`} x={x} y={y} angle={angle} patches={patches ?? true} />
      ))}
    </svg>
  )
}
