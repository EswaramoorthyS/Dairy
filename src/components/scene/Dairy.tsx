import type { ReactNode } from 'react'
import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import styles from './Dairy.module.css'

export type DairyKind =
  'curd' | 'paneer' | 'ghee' | 'butter' | 'buttermilk' | 'cheese' | 'ice-cream'

/** The brand cowbell, drawn around its top centre (about 14 wide, 18 tall at scale 1). */
function Bell({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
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

function Label({ y, children, fill }: { y: number; children: ReactNode; fill: string }) {
  return (
    <text x="60" y={y} textAnchor="middle" className={styles.label} fill={fill}>
      {children}
    </text>
  )
}

function Brand({ y, fill = 'var(--c-night)' }: { y: number; fill?: string }) {
  return (
    <text x="60" y={y} textAnchor="middle" className={styles.brand} fill={fill}>
      Hundred Bells
    </text>
  )
}

function Shadow({ rx }: { rx: number }) {
  return <ellipse cx="60" cy="136.5" rx={rx} ry="3" fill="var(--il-shadow)" />
}

function Curd() {
  return (
    <>
      <Shadow rx={40} />
      <path
        d="M36 68 C12 86 14 122 38 134 Q60 139 82 134 C106 122 108 86 84 68 Z"
        fill="var(--il-clay)"
      />
      <path
        d="M84 68 C108 86 106 122 82 134 Q92 118 93 100 C94 86 89 74 84 68 Z"
        fill="var(--il-clay-shade)"
      />
      <path
        d="M29 92 C27 106 31 119 39 127"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.22"
      />
      {/* Paper cover tied over the mouth of the pot */}
      <ellipse cx="60" cy="62" rx="28" ry="7" fill="#fbf6ea" />
      <path d="M32 62 Q60 69 88 62 L86 76 Q60 70 34 76 Z" fill="var(--il-paper)" />
      <path
        d="M34 72 Q60 66 86 72"
        fill="none"
        stroke="var(--il-leather)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="60"
        cy="103"
        r="19"
        fill="var(--c-milk)"
        stroke="var(--c-brass)"
        strokeWidth="2"
      />
      <Bell x={60} y={88} scale={0.62} />
      <Label y={113} fill="var(--c-night)">
        Curd
      </Label>
    </>
  )
}

function Paneer() {
  return (
    <>
      <Shadow rx={52} />
      <rect x="8" y="126" width="104" height="10" rx="3" fill="var(--il-steel-light)" />
      <rect x="8" y="126" width="104" height="2" fill="var(--il-steel)" />
      <path d="M16 90 L28 80 H108 L96 90 Z" fill="#fffbf1" />
      <path d="M96 90 L108 80 V117 L96 127 Z" fill="#ece2c8" />
      <rect x="16" y="90" width="80" height="37" fill="#fbf5e6" />
      {/* Clear wrap catching the light */}
      <path d="M20 94 H90" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <path d="M30 82 H104" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="16" y="99" width="80" height="17" fill="var(--c-pasture)" />
      <text x="56" y="111.5" textAnchor="middle" className={styles.label} fill="var(--c-milk)">
        Paneer
      </text>
      <text x="56" y="124" textAnchor="middle" className={styles.brand} fill="var(--c-night)">
        Hundred Bells
      </text>
    </>
  )
}

function Ghee() {
  return (
    <>
      <Shadow rx={34} />
      <path
        d="M30 62 Q30 56 36 56 H84 Q90 56 90 62 V128 Q90 136 82 136 H38 Q30 136 30 128 Z"
        fill="var(--il-glass)"
      />
      <path d="M33 70 H87 V127 Q87 133 81 133 H39 Q33 133 33 127 Z" fill="var(--il-ghee)" />
      <ellipse cx="60" cy="70" rx="27" ry="3" fill="#f2cb6a" />
      <rect x="36" y="64" width="5" height="62" rx="2.5" fill="#fff" opacity="0.5" />
      <rect x="34" y="52" width="52" height="6" fill="#ddd6c4" />
      <rect x="31" y="38" width="58" height="16" rx="3" fill="var(--c-brass)" />
      {[44, 49].map((y) => (
        <path key={y} d={`M33 ${y} H87`} stroke="#a87b22" strokeWidth="1" />
      ))}
      <rect x="30" y="86" width="60" height="30" fill="var(--c-night)" />
      <Label y={104} fill="var(--c-brass-soft)">
        Ghee
      </Label>
      <Brand y={112} fill="var(--c-milk)" />
    </>
  )
}

function Butter() {
  return (
    <>
      <Shadow rx={54} />
      <path d="M8 100 L22 90 H114 L100 100 Z" fill="#fff8de" />
      <path d="M100 100 L114 90 V126 L100 136 Z" fill="#ecd99c" />
      <rect x="8" y="100" width="92" height="36" fill="var(--il-butter)" />
      {/* Paper folds on the top of the wrap */}
      <path d="M22 90 L36 100 M100 90 L86 100" stroke="#e6d399" strokeWidth="1.2" />
      <rect x="8" y="107" width="92" height="18" fill="var(--c-brass)" />
      <text x="54" y="120" textAnchor="middle" className={styles.label} fill="var(--c-ink)">
        Butter
      </text>
      <text x="54" y="132.5" textAnchor="middle" className={styles.brand} fill="var(--c-night)">
        Hundred Bells
      </text>
    </>
  )
}

function Buttermilk() {
  return (
    <>
      <Shadow rx={24} />
      <path
        d="M44 60 Q44 52 52 47 V36 H68 V47 Q76 52 76 60 V130 Q76 136 70 136 H50 Q44 136 44 130 Z"
        fill="var(--il-glass)"
      />
      <path d="M46 64 H74 V129 Q74 134 69 134 H51 Q46 134 46 129 Z" fill="#f5f2e4" />
      {/* Specks of roasted cumin and curry leaf */}
      {[
        [52, 70],
        [66, 74],
        [58, 78],
        [70, 124],
        [52, 126],
        [62, 130],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.9" fill="#7d6b3c" />
      ))}
      <rect x="48" y="62" width="3" height="64" rx="1.5" fill="#fff" opacity="0.7" />
      <rect x="50" y="26" width="20" height="11" rx="2" fill="var(--c-pasture)" />
      <rect x="44" y="84" width="32" height="34" fill="var(--c-pasture)" />
      <Bell x={60} y={87} scale={0.48} />
      <text x="60" y="106" textAnchor="middle" className={styles.small} fill="var(--c-milk)">
        Chaas
      </text>
      <text x="60" y="114" textAnchor="middle" className={styles.tiny} fill="var(--c-milk)">
        masala
      </text>
    </>
  )
}

/** A wedge cut from the wheel, holes and all, on a wooden board with a label flag. */
function Cheese() {
  // Holes in the cut face and on the top, as [cx, cy, rx, ry]
  const faceHoles = [
    [27, 114, 3.6, 3.2],
    [45, 123, 5, 4.4],
    [63, 113, 3, 2.7],
    [75, 126, 4, 3.6],
    [33, 127, 2.4, 2.2],
  ]
  const topHoles = [
    [42, 99, 3.6, 1.6],
    [84, 97, 3, 1.3],
  ]
  return (
    <>
      <Shadow rx={54} />
      {/* Wooden board */}
      <path d="M6 128 H114 L110 136 H10 Z" fill="var(--il-wood)" />
      <path d="M6 128 H114" stroke="#a87a4c" strokeWidth="1.5" />
      {/* Rind along the curved back */}
      <path d="M88 106 Q104 100 110 84 V110 Q104 124 88 130 Z" fill="var(--il-cheese-rind)" />
      {/* Top of the wedge */}
      <path d="M12 98 L88 106 Q104 100 110 84 Z" fill="#f8dc7e" />
      {/* Cut face */}
      <path d="M12 98 L88 106 V130 L12 128 Z" fill="var(--il-cheese)" />
      {faceHoles.map(([cx, cy, rx, ry]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill="#dcaa33" />
      ))}
      {topHoles.map(([cx, cy, rx, ry]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill="#e9bd48" />
      ))}
      <path d="M12 98 L88 106" stroke="#fff" strokeWidth="1.5" opacity="0.5" />
      {/* Label flag on a wooden pick */}
      <path d="M58 101 V52" stroke="var(--il-wood)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M58 50 H112 Q115 50 115 53 V71 Q115 74 112 74 H58 Z" fill="var(--c-night)" />
      <Bell x={66} y={55} scale={0.62} />
      <text x="91" y="64" textAnchor="middle" className={styles.small} fill="var(--c-brass-soft)">
        Cheese
      </text>
      <text x="91" y="71" textAnchor="middle" className={styles.tiny} fill="var(--c-sky)">
        aged 6 weeks
      </text>
    </>
  )
}

function IceCream() {
  return (
    <>
      <Shadow rx={36} />
      <path d="M24 70 H96 L88 132 Q87 136 83 136 H37 Q33 136 32 132 Z" fill="#fbfbf8" />
      <path d="M96 70 L88 132 Q87 136 83 136 H77 L86 70 Z" fill="#e6ecef" />
      <path d="M26.8 92 H93.2 L90.4 114 H29.6 Z" fill="var(--c-night)" />
      <Bell x={60} y={75} scale={0.6} />
      <text x="60" y="107" textAnchor="middle" className={styles.label} fill="var(--c-brass-soft)">
        Vanilla
      </text>
      <text x="60" y="125" textAnchor="middle" className={styles.tiny} fill="var(--c-ink-muted)">
        ice cream
      </text>
      <path d="M20 63 Q20 58 25 58 H95 Q100 58 100 63 V70 H20 Z" fill="var(--c-brass)" />
      <path d="M24 61 H96" stroke="var(--c-brass-soft)" strokeWidth="1.5" strokeLinecap="round" />
    </>
  )
}

const drawings: Record<DairyKind, () => ReactNode> = {
  curd: Curd,
  paneer: Paneer,
  ghee: Ghee,
  butter: Butter,
  buttermilk: Buttermilk,
  cheese: Cheese,
  'ice-cream': IceCream,
}

type DairyPackProps = IllustrationProps & { kind: DairyKind }

/**
 * A Hundred Bells dairy product: curd pot, paneer, ghee jar, butter, chaas bottle,
 * cheese wedge or ice cream tub. All share one 120 x 140 box, standing on its
 * bottom edge, so they line up on a shelf at their real relative sizes.
 */
export function DairyPack({ kind, ...props }: DairyPackProps) {
  const Drawing = drawings[kind]
  return (
    <SceneSvg viewBox="0 0 120 140" {...props}>
      <g data-part={kind}>
        <Drawing />
      </g>
    </SceneSvg>
  )
}
