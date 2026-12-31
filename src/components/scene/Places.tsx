import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import { useSvgId } from './useSvgId'
import styles from './Places.module.css'

/**
 * Milking hall backdrop (viewBox 600 x 260, ground at y = 256).
 * An open hall with lamps, a tiled wall and the milk line running along it.
 * Place cows and milking machines in front of it.
 */
export function MilkingHall(props: IllustrationProps) {
  const lamps = [110, 300, 490]
  const glowId = useSvgId('lamp-glow')
  return (
    <SceneSvg viewBox="0 0 600 260" {...props}>
      <defs>
        {/* Soft pool of light that fades out from the lamp shade */}
        <radialGradient id={glowId} cx="0.5" cy="0" r="1" fx="0.5" fy="0">
          <stop offset="0" stopColor="var(--c-brass-soft)" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="var(--c-brass-soft)" stopOpacity="0.25" />
          <stop offset="1" stopColor="var(--c-brass-soft)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="4" y="252" width="592" height="4" rx="2" fill="var(--il-shadow)" />
      <rect x="14" y="80" width="572" height="172" fill="#f2f5f7" />
      <path d="M14 84 L300 36 L586 84 Z" fill="var(--il-wall)" />

      {/* Tiled lower wall */}
      <rect x="14" y="196" width="572" height="56" fill="var(--il-steel-light)" />
      {Array.from({ length: 23 }, (_, index) => (
        <path
          key={index}
          d={`M${14 + index * 25} 196 V252`}
          stroke="var(--il-steel)"
          strokeWidth="1"
        />
      ))}
      <path d="M14 224 H586" stroke="var(--il-steel)" strokeWidth="1" />

      {[60, 200, 340, 480].map((x) => (
        <rect
          key={x}
          x={x}
          y="106"
          width="60"
          height="30"
          rx="3"
          fill="var(--c-sky)"
          opacity="0.85"
        />
      ))}

      {/* Milk line with milk flowing towards the plant */}
      <path d="M14 166 H586" stroke="var(--il-steel)" strokeWidth="8" strokeLinecap="round" />
      <path
        className={styles.flow}
        d="M14 166 H586"
        stroke="var(--c-milk)"
        strokeWidth="3"
        strokeDasharray="6 10"
      />

      {[14, 204, 394, 578].map((x) => (
        <rect key={x} x={x} y="82" width="8" height="170" fill="var(--il-steel-dark)" />
      ))}
      <path d="M0 84 L300 26 L600 84 L600 94 L300 38 L0 94 Z" fill="var(--c-pasture-deep)" />

      <rect x="262" y="50" width="76" height="16" rx="3" fill="var(--c-brass)" />
      <text x="300" y="61.5" textAnchor="middle" className={styles.sign} fill="var(--c-ink)">
        Milking hall
      </text>

      {lamps.map((x) => (
        <g key={x}>
          <path d={`M${x} 62 V76`} stroke="var(--il-steel-dark)" strokeWidth="1.5" />
          <path
            className={styles.glow}
            d={`M${x - 12} 86 L${x - 58} 196 H${x + 58} L${x + 12} 86 Z`}
            fill={`url(#${glowId})`}
          />
          <path
            d={`M${x - 12} 86 L${x - 6} 76 H${x + 6} L${x + 12} 86 Z`}
            fill="var(--c-night-raised)"
          />
        </g>
      ))}

      <rect x="8" y="248" width="584" height="8" rx="2" fill="var(--il-steel)" />
    </SceneSvg>
  )
}

/**
 * A customer's front door at 7 AM (viewBox 320 x 260, ground at y = 256),
 * with the morning's milk waiting in the basket on the step.
 */
export function Doorstep(props: IllustrationProps) {
  const glassId = useSvgId('window')
  const windows = [42, 206]
  return (
    <SceneSvg viewBox="0 0 320 260" {...props}>
      <defs>
        <clipPath id={glassId}>
          {windows.map((x) => (
            <rect key={x} x={x} y="104" width="72" height="56" rx="3" />
          ))}
        </clipPath>
      </defs>
      <rect x="10" y="252" width="300" height="4" rx="2" fill="var(--il-shadow)" />
      <rect x="20" y="70" width="280" height="186" fill="#e2ecef" />
      <rect x="8" y="58" width="304" height="14" rx="3" fill="var(--c-night-raised)" />

      {/* Windows with a morning glint */}
      {windows.map((x) => (
        <g key={x}>
          <rect x={x} y="104" width="72" height="56" rx="3" fill="var(--c-sky)" />
          <path
            d={`M${x + 36} 104 V160 M${x} 132 H${x + 72}`}
            stroke="var(--il-steel-dark)"
            strokeWidth="2"
          />
          <rect
            x={x}
            y="104"
            width="72"
            height="56"
            rx="3"
            fill="none"
            stroke="var(--il-steel-dark)"
            strokeWidth="3"
          />
          <rect x={x - 4} y="160" width="80" height="6" rx="2" fill="var(--il-steel)" />
        </g>
      ))}
      <g clipPath={`url(#${glassId})`}>
        <rect
          className={styles.glint}
          x="0"
          y="96"
          width="18"
          height="76"
          fill="#fff"
          opacity="0.45"
        />
      </g>

      {/* Front door */}
      <rect x="124" y="128" width="72" height="122" fill="var(--il-steel-light)" />
      <rect x="130" y="134" width="60" height="116" fill="var(--c-pasture-deep)" />
      <rect x="144" y="146" width="32" height="20" rx="3" fill="var(--c-sky)" opacity="0.75" />
      <path d="M138 180 H182 V240 H138 Z" fill="none" stroke="var(--c-pasture)" strokeWidth="2" />
      <circle cx="181" cy="196" r="3.2" fill="var(--c-brass)" />
      <rect x="206" y="178" width="26" height="20" rx="3" fill="var(--c-brass)" />
      <text x="219" y="192.5" textAnchor="middle" className={styles.number} fill="var(--c-ink)">
        7
      </text>
      <rect x="112" y="248" width="96" height="8" rx="2" fill="var(--il-steel)" />

      {/* Plant by the door */}
      <g transform="translate(249 228)">
        <g className={styles.leaves}>
          <ellipse
            cx="-8"
            cy="-14"
            rx="5"
            ry="13"
            transform="rotate(-25 -8 -14)"
            fill="var(--c-pasture)"
          />
          <ellipse
            cx="8"
            cy="-14"
            rx="5"
            ry="13"
            transform="rotate(25 8 -14)"
            fill="var(--c-pasture)"
          />
          <ellipse cx="0" cy="-20" rx="5" ry="15" fill="#3c7d52" />
        </g>
      </g>
      <path d="M236 226 H262 L258 252 H240 Z" fill="var(--il-wood)" />

      {/* Milk basket on the step */}
      <g data-part="milk-basket">
        <rect x="84" y="218" width="16" height="26" rx="5" fill="#fff" />
        <rect x="84" y="228" width="16" height="6" fill="var(--c-brass)" />
        <rect x="98" y="214" width="16" height="30" rx="5" fill="#fff" />
        <rect x="98" y="226" width="16" height="6" fill="#3f7aa3" />
        <path d="M80 230 H118 L115 252 H83 Z" fill="var(--il-steel)" opacity="0.9" />
        <path
          d="M80 230 H118 M81.5 238 H116.5 M83 246 H115 M90 230 V252 M99 230 V252 M108 230 V252"
          stroke="var(--il-steel-dark)"
          strokeWidth="1.4"
        />
        <path
          d="M84 230 Q99 210 114 230"
          fill="none"
          stroke="var(--il-steel-dark)"
          strokeWidth="2"
        />
      </g>
    </SceneSvg>
  )
}

const pouchBands = ['var(--c-brass)', '#3f7aa3', 'var(--c-pasture)', 'var(--c-sky)']

/**
 * The packing line (viewBox 240 x 64, ground at y = 62): sealed pouches ride a belt
 * through a quality-check scanner.
 */
export function PackingLine(props: IllustrationProps) {
  const beltId = useSvgId('belt')
  return (
    <SceneSvg viewBox="0 0 240 64" {...props}>
      <defs>
        <clipPath id={beltId}>
          <rect x="10" y="0" width="220" height="34" />
        </clipPath>
      </defs>
      <rect x="10" y="61" width="220" height="3" rx="1.5" fill="var(--il-shadow)" />
      {[24, 118, 210].map((x) => (
        <rect key={x} x={x} y="38" width="6" height="24" fill="var(--il-steel-dark)" />
      ))}
      <g clipPath={`url(#${beltId})`}>
        <g className={styles.belt} data-part="pouches">
          {Array.from({ length: 7 }, (_, index) => {
            const x = -30 + index * 40
            return (
              <g key={index}>
                <rect
                  x={x}
                  y="5"
                  width="22"
                  height="28"
                  rx="6"
                  fill="#fff"
                  stroke="var(--c-line)"
                />
                <rect
                  x={x}
                  y="19"
                  width="22"
                  height="6"
                  fill={pouchBands[index % pouchBands.length]}
                />
                <circle cx={x + 11} cy="12" r="2.4" fill="var(--c-brass)" />
              </g>
            )
          })}
        </g>
      </g>
      <rect x="10" y="32" width="220" height="8" rx="4" fill="#3a3f46" />
      {Array.from({ length: 9 }, (_, index) => (
        <circle key={index} cx={18 + index * 26} cy="36" r="2.2" fill="var(--il-steel)" />
      ))}

      {/* Quality-check scanner arch */}
      <rect
        className={styles.scan}
        x="152"
        y="6"
        width="14"
        height="26"
        fill="var(--c-sky)"
        opacity="0.45"
      />
      <path
        d="M146 32 V8 Q146 2 152 2 H166 Q172 2 172 8 V32"
        fill="none"
        stroke="var(--il-steel-dark)"
        strokeWidth="4"
      />
      <circle className={styles.led} cx="159" cy="4" r="1.6" fill="var(--c-brass)" />
    </SceneSvg>
  )
}

/**
 * Town street backdrop (viewBox 600 x 260, ground at y = 256).
 * A block of flats, a corner shop opening for the day and a taller block, with the
 * street lamps still on. The milk vans drive past in front of it.
 */
export function TownStreet(props: IllustrationProps) {
  const glowId = useSvgId('street-glow')
  const flatWindows = [34, 82, 130].flatMap((x) => [78, 122, 166].map((y) => [x, y] as const))
  const towerWindows = [428, 468, 508, 548].flatMap((x) =>
    [44, 80, 116, 152, 188].map((y) => [x, y] as const),
  )
  // Windows with the lights still on, as `${x}-${y}`. The first one switches off and on.
  const lit = ['130-78', '34-122', '82-166', '468-44', '548-116', '428-152']
  const awning = Array.from({ length: 7 }, (_, index) => 196 + index * 28)
  const lamps = [186, 402]

  const windowFill = (x: number, y: number) =>
    lit.includes(`${x}-${y}`) ? 'var(--c-brass-soft)' : 'var(--c-sky)'

  return (
    <SceneSvg viewBox="0 0 600 260" {...props}>
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="var(--c-brass-soft)" stopOpacity="0.8" />
          <stop offset="1" stopColor="var(--c-brass-soft)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="4" y="252" width="592" height="4" rx="2" fill="var(--il-shadow)" />

      {/* Block of flats */}
      <rect x="16" y="60" width="160" height="196" fill="#eadfcf" />
      <rect x="10" y="52" width="172" height="10" rx="3" fill="#c7b59b" />
      {flatWindows.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect
            className={`${x}-${y}` === lit[0] ? styles.dawn : undefined}
            x={x}
            y={y}
            width="28"
            height="30"
            rx="2"
            fill={windowFill(x, y)}
            stroke="var(--il-steel-dark)"
            strokeWidth="2.5"
          />
          <rect x={x - 3} y={y + 30} width="34" height="4" rx="1" fill="#c7b59b" />
        </g>
      ))}
      {[34, 130].map((x) => (
        <rect
          key={x}
          x={x}
          y="212"
          width="28"
          height="26"
          rx="2"
          fill="var(--c-sky)"
          stroke="var(--il-steel-dark)"
          strokeWidth="2.5"
        />
      ))}
      <rect x="82" y="208" width="28" height="44" fill="var(--c-pasture-deep)" />
      <rect x="76" y="250" width="40" height="6" rx="1" fill="var(--il-steel)" />

      {/* Corner shop */}
      <rect x="196" y="110" width="196" height="146" fill="#f2f5f7" />
      <rect x="190" y="102" width="208" height="10" rx="3" fill="var(--il-steel-dark)" />
      {[224, 328].map((x) => (
        <rect
          key={x}
          x={x}
          y="120"
          width="40"
          height="24"
          rx="2"
          fill="var(--c-sky)"
          stroke="var(--il-steel-dark)"
          strokeWidth="2.5"
        />
      ))}
      <rect x="196" y="150" width="196" height="22" fill="var(--c-pasture)" />
      <text x="294" y="165.5" textAnchor="middle" className={styles.number} fill="var(--c-milk)">
        Corner shop
      </text>
      {awning.map((x, index) => (
        <path
          key={x}
          d={`M${x} 172 H${x + 28} V184 A14 6 0 0 1 ${x} 184 Z`}
          fill={index % 2 ? 'var(--c-milk)' : 'var(--c-brass)'}
        />
      ))}
      {/* Window display: milk pouches on a shelf */}
      <rect
        x="208"
        y="196"
        width="92"
        height="48"
        rx="2"
        fill="#dbe9f0"
        stroke="var(--il-steel-dark)"
        strokeWidth="2.5"
      />
      {[218, 238, 258, 278].map((x, index) => (
        <g key={x}>
          <rect x={x} y="212" width="14" height="22" rx="4" fill="#fff" />
          <rect
            x={x}
            y="220"
            width="14"
            height="5"
            fill={index % 2 ? '#3f7aa3' : 'var(--c-brass)'}
          />
        </g>
      ))}
      <rect x="210" y="234" width="88" height="5" fill="var(--il-wood)" />
      {/* Door with the shutter half up */}
      <rect x="316" y="194" width="60" height="58" fill="#34425a" />
      <rect x="316" y="194" width="60" height="24" fill="var(--il-steel)" />
      <path
        d="M316 200 H376 M316 206 H376 M316 212 H376"
        stroke="var(--il-steel-dark)"
        strokeWidth="1.4"
      />
      <rect x="312" y="190" width="68" height="4" fill="var(--il-steel-dark)" />

      {/* Taller block with a water tank on the roof */}
      <rect x="412" y="28" width="172" height="228" fill="#dde6ec" />
      <rect x="406" y="20" width="184" height="10" rx="3" fill="var(--il-steel-dark)" />
      <path d="M528 20 V12 M550 20 V12" stroke="var(--il-steel-dark)" strokeWidth="3" />
      <rect x="520" y="2" width="38" height="12" rx="4" fill="var(--il-steel)" />
      {towerWindows.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="22"
          height="24"
          rx="2"
          fill={windowFill(x, y)}
          stroke="var(--il-steel-dark)"
          strokeWidth="2.5"
        />
      ))}
      <rect x="484" y="220" width="32" height="32" fill="var(--c-night-raised)" />
      <rect x="478" y="250" width="44" height="6" rx="1" fill="var(--il-steel)" />

      {/* Street lamps, still on */}
      {lamps.map((x, index) => (
        <g key={x}>
          <circle
            className={styles.glow}
            style={{ animationDelay: `${-index * 1.4}s` }}
            cx={x + 15}
            cy="126"
            r="26"
            fill={`url(#${glowId})`}
          />
          <rect x={x - 2} y="122" width="4" height="134" fill="var(--il-steel-dark)" />
          <path
            d={`M${x} 124 Q${x} 116 ${x + 10} 116 H${x + 12}`}
            fill="none"
            stroke="var(--il-steel-dark)"
            strokeWidth="3"
          />
          <path
            d={`M${x + 8} 115 H${x + 22} L${x + 19} 121 H${x + 11} Z`}
            fill="var(--c-night-raised)"
          />
          <rect x={x + 11} y="121" width="8" height="3" rx="1.5" fill="var(--c-brass-soft)" />
        </g>
      ))}
    </SceneSvg>
  )
}
