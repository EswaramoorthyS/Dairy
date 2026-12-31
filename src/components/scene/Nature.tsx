import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import styles from './Nature.module.css'

function Reeds({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.sway}>
        {[
          [-6, -24],
          [0, -30],
          [6, -22],
          [11, -16],
        ].map(([dx, height]) => (
          <g key={dx}>
            <path
              d={`M${dx} 0 Q${dx + 2} ${height / 2} ${dx + 1} ${height}`}
              stroke="var(--c-pasture-deep)"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
            {height < -20 && (
              <rect x={dx - 1.2} y={height - 1} width="4" height="8" rx="2" fill="var(--il-wood)" />
            )}
          </g>
        ))}
      </g>
    </g>
  )
}

function Duck({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.bob} style={{ animationDelay: `calc(var(--delay, 0s) - ${delay}s)` }}>
        <ellipse cx="0" cy="5" rx="13" ry="2" fill="#fff" opacity="0.35" />
        <path d="M-10 0 Q-10 -8 0 -8 Q6 -8 8 -4 L12 -4 Q12 2 6 4 H-6 Q-10 4 -10 0 Z" fill="#fff" />
        <path d="M-6 -3 Q0 -6 5 -3" stroke="var(--il-steel)" strokeWidth="1.2" fill="none" />
        <circle cx="6" cy="-11" r="4.5" fill="#fff" />
        <path d="M10 -12.5 L14.5 -11 L10 -9.5 Z" fill="var(--c-brass)" />
        <circle cx="7.4" cy="-12" r="0.9" fill="var(--c-ink)" />
      </g>
    </g>
  )
}

/** The farm pond, with ripples, a shimmer on the water, reeds and two ducks. */
export function Pond(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 320 92" {...props}>
      <path
        d="M16 48 Q32 12 160 12 Q290 10 306 42 Q320 70 254 80 Q160 92 62 80 Q2 72 16 48 Z"
        fill="var(--c-pasture)"
        opacity="0.35"
      />
      <path
        d="M24 46 Q40 16 160 16 Q284 14 300 42 Q312 66 252 76 Q160 88 66 76 Q10 68 24 46 Z"
        fill="var(--il-water)"
      />
      <path
        d="M70 52 Q90 30 170 30 Q250 30 262 50 Q268 64 220 68 Q160 74 100 68 Q62 64 70 52 Z"
        fill="var(--il-water-deep)"
        opacity="0.45"
      />
      {[
        { d: 'M90 36 H120', delay: 0 },
        { d: 'M180 44 H224', delay: 1.1 },
        { d: 'M130 62 H158', delay: 2 },
      ].map((line) => (
        <path
          key={line.d}
          className={styles.shimmer}
          d={line.d}
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ animationDelay: `calc(var(--delay, 0s) - ${line.delay}s)` }}
        />
      ))}
      {[
        { cx: 150, cy: 50, delay: 0 },
        { cx: 230, cy: 58, delay: 1.6 },
      ].map((ripple) => (
        <ellipse
          key={ripple.cx}
          className={styles.ripple}
          cx={ripple.cx}
          cy={ripple.cy}
          rx="22"
          ry="6"
          fill="none"
          stroke="#fff"
          strokeWidth="1.4"
          style={{ animationDelay: `calc(var(--delay, 0s) - ${ripple.delay}s)` }}
        />
      ))}
      <Duck x={100} y={50} delay={0} />
      <Duck x={196} y={60} delay={0.9} />
      <ellipse cx="30" cy="66" rx="7" ry="4" fill="var(--il-steel-dark)" />
      <ellipse cx="292" cy="58" rx="6" ry="3.5" fill="var(--il-steel-dark)" />
      <Reeds x={36} y={60} />
      <Reeds x={282} y={52} />
    </SceneSvg>
  )
}

/** A shade tree whose canopy sways a little. */
export function Tree(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 140 180" {...props}>
      <ellipse cx="70" cy="176" rx="40" ry="4" fill="var(--il-shadow)" />
      <path d="M64 176 L66 100 Q70 96 74 100 L76 176 Z" fill="var(--il-wood)" />
      <path
        d="M70 120 L52 96 M71 110 L90 92"
        stroke="var(--il-wood)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g transform="translate(70 104)">
        <g className={styles.canopy}>
          <circle cx="0" cy="-48" r="44" fill="var(--c-pasture)" />
          <circle cx="-26" cy="-24" r="30" fill="var(--c-pasture-deep)" />
          <circle cx="28" cy="-26" r="32" fill="#3c7d52" />
          <circle cx="-10" cy="-66" r="14" fill="#4d8f62" />
        </g>
      </g>
    </SceneSvg>
  )
}

/** A rectangular hay bale tied with twine. */
export function HayBale(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 80 54" {...props}>
      <ellipse cx="40" cy="51" rx="36" ry="2.5" fill="var(--il-shadow)" />
      <rect x="4" y="8" width="72" height="42" rx="6" fill="var(--il-hay)" />
      <path
        d="M10 16 l6 -2 M30 14 l7 2 M48 18 l6 -3 M14 30 l7 1 M38 34 l6 -2 M58 28 l7 2 M12 42 l6 -1 M44 44 l7 1 M62 40 l5 -2"
        stroke="var(--il-hay-dark)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M24 8 V50 M56 8 V50" stroke="#8d6a2f" strokeWidth="2.2" />
    </SceneSvg>
  )
}

/** A long feed trough heaped with green fodder. */
export function FeedTrough(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 160 56" {...props}>
      <ellipse cx="80" cy="53" rx="72" ry="2.5" fill="var(--il-shadow)" />
      <path d="M14 24 C28 8 56 14 78 10 C104 6 130 14 146 24 Z" fill="var(--il-fodder)" />
      <path
        d="M30 18 l5 -3 M52 14 l6 1 M74 12 l5 -2 M96 12 l6 2 M118 15 l5 -2 M40 21 l6 0 M86 18 l6 -1 M128 20 l5 0"
        stroke="#557a2c"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M8 22 H152 L144 50 H16 Z" fill="#b9c3c9" />
      <rect x="6" y="19" width="148" height="6" rx="2" fill="var(--il-steel-dark)" />
    </SceneSvg>
  )
}

/** A small tuft of grass for dressing scenes. */
export function GrassTuft(props: IllustrationProps) {
  return (
    <SceneSvg viewBox="0 0 40 22" {...props}>
      <g transform="translate(20 22)">
        <g className={styles.sway}>
          <path
            d="M-12 0 Q-12 -10 -16 -16 M-6 0 Q-6 -12 -4 -20 M0 0 Q2 -12 8 -18 M6 0 Q8 -8 14 -12"
            stroke="var(--c-pasture)"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>
    </SceneSvg>
  )
}
