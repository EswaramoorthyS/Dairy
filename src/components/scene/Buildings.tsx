import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import { useSvgId } from './useSvgId'
import styles from './Buildings.module.css'

function Fan({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--c-night-raised)" />
      <g className={styles.spin}>
        {[0, 90, 180, 270].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy={-r * 0.45}
            rx={r * 0.2}
            ry={r * 0.42}
            transform={`rotate(${angle})`}
            fill="var(--il-steel)"
          />
        ))}
      </g>
      <circle r={r * 0.18} fill="var(--il-steel-dark)" />
      <circle r={r} fill="none" stroke="var(--il-steel)" strokeWidth="3" />
    </g>
  )
}

/** A cow peeking out of the barn door, seen from the front. */
function PeekingCow() {
  return (
    <g transform="translate(200 168)">
      <g className={styles.peek}>
        <ellipse
          cx="-15"
          cy="-10"
          rx="8"
          ry="3.5"
          transform="rotate(-20 -15 -10)"
          fill="var(--il-cow-black)"
        />
        <ellipse
          cx="15"
          cy="-10"
          rx="8"
          ry="3.5"
          transform="rotate(20 15 -10)"
          fill="var(--il-cow-black)"
        />
        <ellipse cx="0" cy="0" rx="13" ry="16" fill="var(--il-cow-white)" />
        <path d="M-13 -4 C-12 -14 -4 -16 -2 -10 C-1 -4 -8 2 -13 4 Z" fill="var(--il-cow-black)" />
        <ellipse cx="0" cy="11" rx="9.5" ry="6.5" fill="var(--il-muzzle)" />
        <circle cx="-3.5" cy="11" r="1.3" fill="rgb(40 20 15 / 0.6)" />
        <circle cx="3.5" cy="11" r="1.3" fill="rgb(40 20 15 / 0.6)" />
        <circle cx="-6" cy="-3" r="2" fill="var(--c-ink)" />
        <circle cx="6" cy="-3" r="2" fill="var(--c-ink)" />
      </g>
    </g>
  )
}

/** The big cow shed: gable front with a cooling fan, open feeding wings and a cow at the door. */
export function Barn(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 400 210" {...props}>
      <rect x="6" y="204" width="388" height="4" rx="2" fill="var(--il-shadow)" />

      {/* Side wings with open, railed feeding bays */}
      {[
        { wall: 12, band: 22, roof: 'M0 122 L126 84 L126 98 L8 130 Z' },
        { wall: 276, band: 282, roof: 'M400 122 L274 84 L274 98 L392 130 Z' },
      ].map((wing) => (
        <g key={wing.wall}>
          <rect x={wing.wall} y="118" width="112" height="88" fill="var(--il-wall)" />
          <path d={wing.roof} fill="var(--c-pasture-deep)" />
          <rect x={wing.band} y="136" width="96" height="34" fill="var(--c-night-raised)" />
          <rect x={wing.band} y="130" width="96" height="8" rx="3" fill="var(--c-sky)" />
          {Array.from({ length: 8 }, (_, index) => (
            <rect
              key={index}
              x={wing.band + 6 + index * 12}
              y="138"
              width="2"
              height="32"
              fill="var(--il-steel)"
            />
          ))}
          <rect x={wing.band} y="168" width="96" height="4" fill="var(--il-steel-dark)" />
        </g>
      ))}

      {/* Main gable */}
      <rect x="124" y="84" width="152" height="122" fill="#f2f5f7" />
      <path d="M124 92 L200 34 L276 92 Z" fill="var(--il-wall)" />
      <path d="M108 96 L200 22 L292 96 L282 100 L200 38 L118 100 Z" fill="var(--c-pasture-deep)" />
      <Fan x={200} y={66} r={17} />

      {/* Roof turbine vent */}
      <rect x="194" y="12" width="12" height="12" rx="2" fill="var(--il-steel-dark)" />
      <g transform="translate(200 10)">
        <ellipse cx="0" cy="0" rx="9" ry="6" fill="var(--il-steel)" />
        <g className={styles.spinFast}>
          <path d="M-8 0 H8 M0 -5 V5" stroke="var(--il-steel-dark)" strokeWidth="1.6" />
        </g>
      </g>

      <rect x="178" y="102" width="44" height="15" rx="3" fill="var(--c-brass)" />
      <text x="200" y="112.5" textAnchor="middle" className={styles.sign} fill="var(--c-ink)">
        Shed 2
      </text>

      {/* Open door, lamp-lit, with a cow looking out */}
      <rect x="162" y="124" width="76" height="82" fill="var(--c-night-raised)" />
      <circle
        className={styles.lamp}
        cx="200"
        cy="134"
        r="28"
        fill="var(--c-brass-soft)"
        opacity="0.22"
      />
      <rect x="194" y="124" width="12" height="5" rx="2" fill="var(--c-brass-soft)" />
      <PeekingCow />
      {[130, 236].map((x) => (
        <g key={x}>
          <rect x={x} y="122" width="34" height="84" fill="var(--il-steel)" />
          <path
            d={`M${x} 122 L${x + 34} 206 M${x + 34} 122 L${x} 206`}
            stroke="var(--il-steel-dark)"
            strokeWidth="2"
          />
          <rect
            x={x}
            y="122"
            width="34"
            height="84"
            fill="none"
            stroke="var(--il-steel-dark)"
            strokeWidth="2"
          />
        </g>
      ))}
      <rect x="126" y="118" width="148" height="5" rx="2" fill="var(--il-steel-dark)" />
    </SceneSvg>
  )
}

/** The dairy plant: steel milk silos, solar roof, the brand sign and a loading bay. */
export function DairyPlant(props: IllustrationProps) {
  const panelsId = useSvgId('solar')
  const panels = Array.from({ length: 6 }, (_, index) => {
    const x = 168 + index * 44
    return `M${x} 80 L${x + 10} 62 H${x + 46} L${x + 36} 80 Z`
  })

  return (
    <SceneSvg viewBox="0 0 440 230" {...props}>
      <defs>
        <clipPath id={panelsId}>
          {panels.map((d) => (
            <path key={d} d={d} />
          ))}
        </clipPath>
      </defs>
      <rect x="8" y="224" width="426" height="4" rx="2" fill="var(--il-shadow)" />

      {/* Milk silos */}
      <rect x="14" y="27" width="128" height="4" fill="var(--il-steel-dark)" />
      <path
        d="M14 27 V19 M142 27 V19 M14 20 H142"
        stroke="var(--il-steel-dark)"
        strokeWidth="1.5"
      />
      {[14, 58, 102].map((x) => (
        <g key={x}>
          <rect x={x} y="38" width="40" height="188" rx="6" fill="var(--il-steel)" />
          <ellipse cx={x + 20} cy="38" rx="20" ry="8" fill="var(--il-steel-light)" />
          <rect
            x={x + 8}
            y="46"
            width="5"
            height="172"
            rx="2.5"
            fill="var(--il-steel-light)"
            opacity="0.8"
          />
          <path
            d={`M${x} 92 H${x + 40} M${x} 152 H${x + 40}`}
            stroke="var(--il-steel-dark)"
            strokeWidth="1.5"
          />
        </g>
      ))}
      <path d="M48 44 V224 M54 44 V224" stroke="var(--il-steel-dark)" strokeWidth="1.2" />
      {Array.from({ length: 18 }, (_, index) => (
        <path
          key={index}
          d={`M48 ${50 + index * 10} H54`}
          stroke="var(--il-steel-dark)"
          strokeWidth="1.2"
        />
      ))}
      <rect x="142" y="104" width="22" height="6" fill="var(--il-steel-dark)" />

      {/* Building */}
      <rect x="160" y="86" width="270" height="140" fill="var(--c-milk)" />
      <rect x="160" y="86" width="270" height="140" fill="none" stroke="var(--c-line)" />
      <rect x="160" y="206" width="270" height="20" fill="var(--il-steel-light)" />
      <rect x="156" y="80" width="278" height="9" rx="2" fill="var(--il-steel-dark)" />

      {/* Solar roof with a glint sweeping across */}
      {panels.map((d) => (
        <path key={d} d={d} fill="var(--c-night)" />
      ))}
      {panels.map((d, index) => {
        const x = 168 + index * 44
        return (
          <path
            key={`grid-${d}`}
            d={`M${x + 5} 71 H${x + 41} M${x + 22} 62 L${x + 18} 80`}
            stroke="var(--c-night-raised)"
            strokeWidth="1.2"
          />
        )
      })}
      <g clipPath={`url(#${panelsId})`}>
        <rect
          className={styles.glint}
          x="150"
          y="50"
          width="24"
          height="40"
          fill="#fff"
          opacity="0.35"
        />
      </g>

      {/* Brand sign with a swinging bell */}
      <rect x="196" y="100" width="200" height="36" rx="6" fill="var(--c-night)" />
      <g transform="translate(216 108)">
        <g className={styles.swing}>
          <rect x="-2" y="-1" width="4" height="4" rx="1" fill="var(--c-brass)" />
          <path
            d="M-4 3 H4 Q5 3 5.3 4 L7 12.5 Q7.4 14.5 5.4 14.5 H-5.4 Q-7.4 14.5 -7 12.5 L-5.3 4 Q-5 3 -4 3 Z"
            fill="var(--c-brass)"
          />
          <circle cx="0" cy="16.4" r="1.7" fill="var(--c-brass-soft)" />
        </g>
      </g>
      <text x="232" y="122.5" className={styles.brand} fill="var(--c-milk)">
        Hundred Bells Dairy
      </text>

      {[176, 222, 268, 314].map((x) => (
        <g key={x}>
          <rect x={x} y="150" width="36" height="30" rx="3" fill="var(--c-sky)" />
          <path d={`M${x + 6} 174 L${x + 16} 156`} stroke="#fff" strokeWidth="2" opacity="0.6" />
          <rect
            x={x}
            y="150"
            width="36"
            height="30"
            rx="3"
            fill="none"
            stroke="var(--il-steel-dark)"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {/* Loading bay */}
      <rect x="362" y="146" width="56" height="60" fill="var(--il-steel)" />
      {Array.from({ length: 7 }, (_, index) => (
        <path
          key={index}
          d={`M362 ${154 + index * 8} H418`}
          stroke="var(--il-steel-dark)"
          strokeWidth="1"
        />
      ))}
      <rect x="358" y="140" width="64" height="7" rx="2" fill="var(--il-steel-dark)" />
    </SceneSvg>
  )
}

/** A modern three-blade wind turbine. */
export function WindTurbine(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 120 260" {...props}>
      <ellipse cx="60" cy="256" rx="14" ry="2.5" fill="var(--il-shadow)" />
      <path d="M55 256 L65 256 L61.5 72 L58.5 72 Z" fill="var(--il-steel-light)" />
      <path d="M60 256 L65 256 L61.5 72 L60 72 Z" fill="var(--il-steel)" />
      <rect x="52" y="64" width="18" height="10" rx="3" fill="var(--il-steel-light)" />
      <g transform="translate(58 69)">
        <g className={styles.rotor}>
          {[0, 120, 240].map((angle) => (
            <path
              key={angle}
              d="M0 0 C4 -10 4 -40 0 -55 C-2.5 -40 -3 -10 0 0 Z"
              transform={`rotate(${angle})`}
              fill="#fff"
              stroke="var(--il-steel)"
              strokeWidth="1"
            />
          ))}
        </g>
        <circle r="4.5" fill="var(--il-steel-dark)" />
      </g>
    </SceneSvg>
  )
}
