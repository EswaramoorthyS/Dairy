import styles from './FarmTour.module.css'

/** Distant rolling hills, stretched to fill their box. Decorative. */
export function FarHills() {
  return (
    <svg
      className={styles.hills}
      viewBox="0 0 1600 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 200 V120 C120 70 240 60 380 96 C520 132 620 80 760 62 C900 44 1020 100 1160 104 C1300 108 1420 60 1600 70 V200 Z"
        fill="#4d7a5c"
        opacity="0.55"
      />
      <path
        d="M0 200 V150 C160 120 300 128 460 146 C640 166 760 120 940 116 C1120 112 1240 150 1400 146 C1500 144 1560 132 1600 128 V200 Z"
        fill="#3f6e50"
        opacity="0.75"
      />
    </svg>
  )
}

/** The city on the horizon, where the vans are heading. Decorative. */
export function Skyline({ className }: { className?: string }) {
  const towers: Array<[x: number, width: number, height: number]> = [
    [0, 34, 52],
    [38, 26, 78],
    [68, 40, 60],
    [112, 22, 96],
    [138, 46, 70],
    [188, 30, 110],
    [222, 38, 64],
    [264, 24, 88],
    [292, 44, 56],
    [340, 28, 74],
    [372, 28, 48],
  ]
  return (
    <svg className={className} viewBox="0 0 400 120" aria-hidden="true" focusable="false">
      {towers.map(([x, width, height]) => (
        <g key={x}>
          <rect x={x} y={120 - height} width={width} height={height} fill="#8ea6ba" opacity="0.7" />
          {Array.from({ length: Math.floor(height / 16) }, (_, row) => (
            <rect
              key={row}
              x={x + 5}
              y={128 - height + row * 16}
              width={width - 10}
              height="3"
              fill="#c9d8e3"
              opacity="0.6"
            />
          ))}
        </g>
      ))}
    </svg>
  )
}
