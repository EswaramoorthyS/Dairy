import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import { useSvgId } from './useSvgId'
import styles from './Cow.module.css'

export type CowCoat = 'holstein' | 'jersey' | 'sahiwal'

type CowProps = IllustrationProps & {
  /** holstein: black and white patches. jersey: light brown. sahiwal: red-brown with a hump. */
  coat?: CowCoat
  /** stand: head up, nodding. graze: head down to the grass, nibbling. */
  pose?: 'stand' | 'graze'
  /** A brass bell on a leather collar, swinging as she moves. */
  bell?: boolean
  /** Legs step in a walking cycle (place the cow in a moving container). */
  walking?: boolean
}

type CoatColours = {
  body: string
  shade: string
  head: string
  muzzle: string
  tail: string
  patches: boolean
  hump: boolean
}

const coats: Record<CowCoat, CoatColours> = {
  holstein: {
    body: 'var(--il-cow-white)',
    shade: 'var(--il-cow-white-shade)',
    head: 'var(--il-cow-black)',
    muzzle: 'var(--il-muzzle)',
    tail: 'var(--il-cow-black)',
    patches: true,
    hump: false,
  },
  jersey: {
    body: 'var(--il-cow-brown)',
    shade: 'var(--il-cow-brown-shade)',
    head: 'var(--il-cow-brown-shade)',
    muzzle: '#4a3b33',
    tail: '#5a4030',
    patches: false,
    hump: false,
  },
  sahiwal: {
    body: 'var(--il-cow-red)',
    shade: 'var(--il-cow-red-shade)',
    head: 'var(--il-cow-red-shade)',
    muzzle: '#c98e7b',
    tail: '#3f2418',
    patches: false,
    hump: true,
  },
}

/*
 * Drawing notes (viewBox 200 x 140, ground at y = 136, facing right).
 * Every moving part sits in a <g transform="translate(...)"> placed at its joint,
 * with an inner <g> that the CSS animates around its own 0,0 point.
 */
const BODY =
  'M44 50 C44 40 52 36 62 37 L132 36 C146 36 154 44 154 56 L154 74 C154 90 146 98 132 98 L66 98 C52 98 44 90 44 78 Z'

const pose = {
  stand: {
    neck: 'M126 42 C136 32 150 28 162 32 L170 60 C166 74 152 78 140 72 Z',
    head: 'translate(158 36) rotate(20)',
    collar: 'M155 34 C153 48 151 62 148 74',
    bell: 'translate(148 74)',
  },
  graze: {
    neck: 'M130 44 C144 38 156 46 162 62 L170 90 C166 100 152 100 148 92 L134 66 Z',
    head: 'translate(156 84) rotate(62)',
    collar: 'M139 71 C145 67 152 62 158 57',
    bell: 'translate(139 72)',
  },
}

function Leg({ x, colour, stepClass }: { x: number; colour: string; stepClass?: string }) {
  return (
    <g transform={`translate(${x} 84)`}>
      <g className={stepClass}>
        <rect x="-6" y="0" width="12" height="44" rx="5" fill={colour} />
        <rect x="-6.5" y="42" width="13" height="8" rx="2.5" fill="var(--il-hoof)" />
      </g>
    </g>
  )
}

function Bell() {
  return (
    <g data-part="bell">
      <rect x="-2" y="-1" width="4" height="4" rx="1" fill="var(--c-brass)" />
      <path
        d="M-4 3 H4 Q5 3 5.3 4 L7 12.5 Q7.4 14.5 5.4 14.5 H-5.4 Q-7.4 14.5 -7 12.5 L-5.3 4 Q-5 3 -4 3 Z"
        fill="var(--c-brass)"
      />
      <path
        d="M-2.6 5.5 L-3.8 11.5"
        stroke="var(--c-brass-soft)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="0" cy="16.4" r="1.7" fill="var(--c-brass-soft)" />
    </g>
  )
}

function BellOnCollar({ collar, at }: { collar: string; at: string }) {
  return (
    <>
      <path
        d={collar}
        fill="none"
        stroke="var(--il-leather)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g transform={at}>
        <g className={styles.bell}>
          <Bell />
        </g>
      </g>
    </>
  )
}

export function Cow({
  coat = 'holstein',
  pose: poseName = 'stand',
  bell = false,
  walking = false,
  ...svgProps
}: CowProps) {
  const colours = coats[coat]
  const p = pose[poseName]
  const clipId = useSvgId('cow-body')
  const canWalk = walking && poseName === 'stand'
  const stepA = canWalk ? styles.stepA : undefined
  const stepB = canWalk ? styles.stepB : undefined

  return (
    <SceneSvg viewBox="0 0 200 140" {...svgProps}>
      <defs>
        <clipPath id={clipId}>
          <path d={BODY} />
        </clipPath>
      </defs>

      <ellipse cx="100" cy="136" rx="62" ry="4" fill="var(--il-shadow)" />

      {/* Far-side legs first, darker, so the near-side legs sit in front */}
      <Leg x={62} colour={colours.shade} stepClass={stepB} />
      <Leg x={140} colour={colours.shade} stepClass={stepA} />

      {colours.hump && (
        <path d="M124 42 C126 24 146 22 152 40 Z" fill={colours.body} data-part="hump" />
      )}

      {/* Tail, swishing from the rump */}
      <g transform="translate(46 46)">
        <g className={styles.tail}>
          <path
            d="M0 0 C-10 12 -12 30 -10 50"
            fill="none"
            stroke={colours.body}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="-10" cy="55" rx="3.6" ry="7" fill={colours.tail} />
        </g>
      </g>

      <path d={p.neck} fill={colours.body} />
      <path d={BODY} fill={colours.body} />

      {colours.patches && (
        <g clipPath={`url(#${clipId})`} fill="var(--il-cow-black)" data-part="patches">
          <path d="M62 30 C74 42 70 58 84 62 C98 66 104 50 100 30 Z" />
          <path d="M110 60 C118 50 134 56 134 72 C134 88 116 94 106 86 C98 78 102 66 110 60 Z" />
          <path d="M40 60 C50 58 58 70 54 84 C50 94 40 96 40 96 Z" />
          <path d="M126 30 C134 40 148 42 160 36 L160 30 Z" />
        </g>
      )}

      {/* Udder */}
      <ellipse cx="72" cy="99" rx="12" ry="6.5" fill="var(--il-muzzle)" />
      <rect x="65" y="102" width="3" height="5" rx="1.5" fill="var(--il-muzzle)" />
      <rect x="71" y="103" width="3" height="5" rx="1.5" fill="var(--il-muzzle)" />
      <rect x="77" y="102" width="3" height="5" rx="1.5" fill="var(--il-muzzle)" />

      <Leg x={52} colour={colours.body} stepClass={stepA} />
      <Leg x={128} colour={colours.body} stepClass={stepB} />

      {/* Standing: the head covers the top of the collar, so the collar goes first */}
      {bell && poseName === 'stand' && <BellOnCollar collar={p.collar} at={p.bell} />}

      {/* Head */}
      <g transform={p.head}>
        <g className={poseName === 'graze' ? styles.headGraze : styles.headStand}>
          <g transform="translate(4 4)">
            <g className={styles.ear}>
              <ellipse cx="-7" cy="1" rx="9" ry="4.2" transform="rotate(-15)" fill={colours.head} />
              <ellipse
                cx="-7"
                cy="1"
                rx="5.5"
                ry="2.2"
                transform="rotate(-15)"
                fill="var(--il-muzzle)"
              />
            </g>
          </g>
          <path
            d="M10 -8 C10 -12 12 -14 15 -14.5"
            fill="none"
            stroke="var(--il-horn)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M0 2 C2 -8 12 -12 22 -10 C32 -8 38 -2 40 8 L43 20 C44 28 38 33 30 32 L18 30 C8 28 2 18 0 10 Z"
            fill={colours.head}
          />
          {coat === 'holstein' && (
            <path
              d="M14 -10 C22 -10 28 -4 30 4 L32 16 L27 16 C25 8 21 2 14 -3 Z"
              fill="var(--il-cow-white)"
            />
          )}
          <g className={poseName === 'graze' ? styles.chew : undefined}>
            <rect x="26" y="15" width="18" height="17" rx="7.5" fill={colours.muzzle} />
            <ellipse cx="40" cy="21" rx="1.5" ry="1.1" fill="rgb(40 20 15 / 0.6)" />
            <path
              d="M31 28.5 Q35.5 30.5 40 28.5"
              fill="none"
              stroke="rgb(40 20 15 / 0.45)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </g>
          <circle cx="20" cy="6" r="3" fill="#fff" />
          <circle className={styles.eye} cx="20.6" cy="6" r="2.1" fill="var(--c-ink)" />
        </g>
      </g>

      {/* Grazing: the collar sits on the lowered neck, in front of the head */}
      {bell && poseName === 'graze' && <BellOnCollar collar={p.collar} at={p.bell} />}
    </SceneSvg>
  )
}
