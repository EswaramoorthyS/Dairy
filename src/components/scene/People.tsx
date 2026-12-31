import type { ReactNode } from 'react'
import { MilkCanShape } from './Milk'
import { SceneSvg } from './SceneSvg'
import type { IllustrationProps } from './types'
import styles from './People.module.css'

/*
 * People (viewBox 110 x 160, ground at y = 154, facing right).
 * Legs hang from the hip at y = 90 and arms from the shoulder at y = 46.
 * Each limb is a <g transform="translate(joint)"> with an inner <g> the CSS swings.
 */

export type SkinTone = 1 | 2 | 3

type PersonProps = IllustrationProps & {
  walking?: boolean
  skin?: SkinTone
}

type Outfit = {
  top: string
  topShade: string
  trousers: string
  trousersShade: string
}

const skinColour = (skin: SkinTone) => `var(--il-skin-${skin})`

function LegPair({ outfit, walking }: { outfit: Outfit; walking: boolean }) {
  return (
    <>
      <Limb at="translate(42 90)" swing={walking ? styles.legBack : undefined}>
        <rect x="-5" y="0" width="10" height="58" rx="4" fill={outfit.trousersShade} />
        <path d="M-6 56 H7 Q13 56 13 61 V64 H-6 Z" fill="#2b2522" />
      </Limb>
      <Limb at="translate(46 90)" swing={walking ? styles.legFront : undefined}>
        <rect x="-5" y="0" width="10" height="58" rx="4" fill={outfit.trousers} />
        <path d="M-6 56 H7 Q13 56 13 61 V64 H-6 Z" fill="#2b2522" />
      </Limb>
    </>
  )
}

/**
 * A limb at a joint. `swing` animates it; `pose` holds it at a fixed angle instead.
 * (A CSS transform on the inner group would override an SVG transform attribute,
 * so the joint position and the rotation live on separate groups.)
 */
function Limb({
  at,
  swing,
  pose,
  children,
}: {
  at: string
  swing?: string
  pose?: number
  children: ReactNode
}) {
  return (
    <g transform={at}>
      <g transform={pose ? `rotate(${pose})` : undefined}>
        <g className={[styles.joint, swing].filter(Boolean).join(' ')}>{children}</g>
      </g>
    </g>
  )
}

function Arm({ colour, skin }: { colour: string; skin: SkinTone }) {
  return (
    <>
      <rect x="-4" y="0" width="8" height="40" rx="4" fill={colour} />
      <circle cx="0" cy="42" r="4.5" fill={skinColour(skin)} />
    </>
  )
}

function Head({ skin, children }: { skin: SkinTone; children?: ReactNode }) {
  const tone = skinColour(skin)
  return (
    <>
      <rect x="40" y="30" width="8" height="10" rx="3" fill={tone} />
      <circle cx="44" cy="22" r="11" fill={tone} />
      <path d="M54.5 18.5 Q58.5 23 54.5 25" fill={tone} />
      <ellipse cx="39.5" cy="23" rx="2.2" ry="3" fill="var(--il-skin-shade)" />
      <circle cx="49.5" cy="21" r="1.4" fill="var(--c-ink)" />
      <path
        d="M50 28 Q52.5 29.5 54.5 27.6"
        fill="none"
        stroke="var(--il-skin-shade)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {children}
    </>
  )
}

/** White farm cap with a brass band, worn by all farm staff. */
function FarmCap() {
  return (
    <>
      <path d="M33 20 Q33 27 37 29.5 L39.5 20 Z" fill="var(--il-hair)" />
      <path d="M32.5 20 Q33 9.5 44 9.5 Q55 9.5 55.5 20 Z" fill="var(--c-milk)" />
      <rect x="32.5" y="17" width="23" height="3" fill="var(--c-brass)" />
      <path d="M52 17.5 H62.5 Q62.5 20.5 57 20.5 H52 Z" fill="var(--il-steel-light)" />
    </>
  )
}

const workerOutfit: Outfit = {
  top: 'var(--c-pasture)',
  topShade: 'var(--c-pasture-deep)',
  trousers: 'var(--c-night-raised)',
  trousersShade: 'var(--c-night)',
}

type WorkerProps = PersonProps & {
  /** none: hands free. can: carries a steel milk can. pitchfork: pitches hay. */
  carry?: 'none' | 'can' | 'pitchfork'
}

/** A farm worker in the green uniform and white cap. */
export function Worker({ walking = false, skin = 2, carry = 'none', ...svgProps }: WorkerProps) {
  const outfit = workerOutfit
  const pitching = carry === 'pitchfork'
  const carryingCan = carry === 'can'

  const upperBody = (
    <>
      <Limb
        at="translate(43 46)"
        swing={walking && !pitching ? styles.armBack : undefined}
        pose={pitching ? -30 : undefined}
      >
        <Arm colour={outfit.topShade} skin={skin} />
      </Limb>

      <rect x="31" y="38" width="26" height="56" rx="10" fill={outfit.top} />
      <rect x="31" y="84" width="26" height="10" rx="3" fill={outfit.trousers} />
      <rect x="47" y="50" width="6" height="6" rx="1.5" fill="var(--c-brass)" />
      <Head skin={skin}>
        <FarmCap />
      </Head>

      {pitching && (
        <g transform="translate(33 107) rotate(-38.7)" data-part="pitchfork">
          <rect x="0" y="-1.5" width="72" height="3" rx="1.5" fill="var(--il-wood)" />
          <rect x="70" y="-6" width="3" height="12" rx="1" fill="var(--il-steel-dark)" />
          <path
            d="M72 -5 H86 M72 0 H87 M72 5 H86"
            stroke="var(--il-steel-dark)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M76 -6 C78 -14 88 -15 92 -8 C94 -4 90 -1 84 -2 C80 -2 77 -3 76 -6 Z"
            fill="var(--il-hay)"
          />
          <path
            d="M79 -8 L86 -11 M81 -5 L90 -7"
            stroke="var(--il-hay-dark)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* With a can, the front arm is drawn after the can so the hand holds its handle */}
      {!carryingCan && (
        <Limb
          at="translate(45 46)"
          swing={walking && !pitching ? styles.armFront : undefined}
          pose={pitching ? -55 : undefined}
        >
          <Arm colour={outfit.top} skin={skin} />
        </Limb>
      )}
    </>
  )

  return (
    <SceneSvg viewBox="0 0 110 160" {...svgProps}>
      <ellipse cx="46" cy="155" rx="20" ry="3" fill="var(--il-shadow)" />
      <g className={walking ? styles.bob : undefined}>
        <LegPair outfit={outfit} walking={walking} />

        {pitching ? (
          <g transform="translate(44 90)">
            <g className={styles.pitch}>
              <g transform="translate(-44 -90)">{upperBody}</g>
            </g>
          </g>
        ) : (
          upperBody
        )}

        {carryingCan && (
          <>
            <g transform="translate(49 86)" data-part="milk-can">
              <g
                className={[styles.joint, walking ? styles.canSway : ''].filter(Boolean).join(' ')}
              >
                <MilkCanShape />
              </g>
            </g>
            <Limb at="translate(45 46)" pose={-6}>
              <Arm colour={outfit.top} skin={skin} />
            </Limb>
          </>
        )}
      </g>
    </SceneSvg>
  )
}

const vetOutfit: Outfit = {
  top: '#ffffff',
  topShade: 'var(--il-steel-light)',
  trousers: 'var(--c-night-raised)',
  trousersShade: 'var(--c-night)',
}

/** The farm vet in a white coat, with a stethoscope, a health tablet and a medical bag. */
export function Vet({ walking = false, skin = 3, ...svgProps }: PersonProps) {
  const outfit = vetOutfit

  return (
    <SceneSvg viewBox="0 0 110 160" {...svgProps}>
      <ellipse cx="46" cy="155" rx="20" ry="3" fill="var(--il-shadow)" />
      <g className={walking ? styles.bob : undefined}>
        <LegPair outfit={outfit} walking={walking} />

        {/* Back arm carries the medical bag, held a little behind so the coat doesn't hide it */}
        <Limb at="translate(43 46)" pose={22} swing={walking ? styles.bagSway : undefined}>
          <Arm colour={outfit.topShade} skin={skin} />
          {/* Counter-rotate around the hand so the bag hangs straight down */}
          <g data-part="vet-bag" transform="rotate(-22 0 42)">
            <path
              d="M-5 40 Q0 33 5 40"
              fill="none"
              stroke="var(--c-pasture-deep)"
              strokeWidth="2"
            />
            <rect x="-10" y="40" width="20" height="15" rx="3" fill="var(--c-pasture)" />
            <path d="M0 44 V51 M-3.5 47.5 H3.5" stroke="#fff" strokeWidth="2" />
          </g>
        </Limb>

        {/* Long white coat */}
        <rect
          x="30"
          y="38"
          width="28"
          height="68"
          rx="10"
          fill="#fff"
          stroke="var(--il-steel)"
          strokeWidth="1"
        />
        <path d="M40 38 L44 47 L48 38 Z" fill="var(--c-sky)" />
        <path d="M44 47 V104" stroke="var(--il-steel)" strokeWidth="1" />
        <rect x="48" y="66" width="7" height="8" rx="1.5" fill="var(--il-steel-light)" />
        <rect x="50" y="63" width="1.6" height="6" rx="0.8" fill="var(--c-brass)" />
        <path
          d="M39 40 Q36 54 43 60 Q50 54 48.5 40"
          fill="none"
          stroke="var(--c-ink)"
          strokeWidth="1.5"
        />
        <circle cx="43" cy="61.5" r="2.4" fill="var(--il-steel-dark)" />

        <Head skin={skin}>
          <path
            d="M33 22 Q31 10 44 10 Q55 10 56 18 Q49 14.5 42 16.5 Q36 18.5 36.5 27 Z"
            fill="var(--il-hair)"
          />
        </Head>

        {/* Health tablet showing a live reading */}
        <g transform="translate(70 56) rotate(-10)" data-part="tablet">
          <rect x="0" y="0" width="22" height="28" rx="3" fill="var(--c-night)" />
          <rect x="2" y="2" width="18" height="24" rx="1.5" fill="var(--c-sky)" />
          <path
            className={styles.pulse}
            d="M3.5 15 H7.5 L9.5 9 L12 21 L14 12.5 H18.5"
            fill="none"
            stroke="var(--c-pasture)"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            className={styles.scan}
            x="2"
            y="2"
            width="18"
            height="2"
            fill="var(--c-brass)"
            opacity="0.7"
          />
        </g>
        <Limb at="translate(45 46)" pose={-50}>
          <Arm colour={outfit.top} skin={skin} />
        </Limb>
      </g>
    </SceneSvg>
  )
}
