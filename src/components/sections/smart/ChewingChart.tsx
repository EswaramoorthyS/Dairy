import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { CHART_START_HOUR, hourLabel, overnightDrop, type MonitoredCow } from '@/data/smart'
import { useElementWidth } from '@/hooks/useElementWidth'
import styles from './ChewingChart.module.css'

/*
 * Column chart: chewing minutes in each hour of the last day, one series, with a
 * dashed reference line for the cow's usual rate. Hover or arrow keys show each
 * hour's value; the same numbers are in the table below the chart.
 *
 * The drawing is as wide as its box (one SVG unit is one CSS pixel), so the
 * labels stay 11 to 12 px on a phone instead of shrinking with the chart.
 */
const DEFAULT_W = 600
const MIN_W = 280
const H = 230
const M = { top: 30, right: 10, bottom: 28, left: 34 }
const PLOT_H = H - M.top - M.bottom
const Y_MAX = 60
const Y_TICKS = [0, 20, 40, 60]
const GAP = 2
const RADIUS = 4

const y = (value: number) => M.top + PLOT_H - (value / Y_MAX) * PLOT_H

/** A column with a 4px rounded top and a square foot on the baseline. */
function columnPath(x: number, width: number, value: number) {
  const top = y(value)
  const bottom = y(0)
  const r = Math.min(RADIUS, width / 2, bottom - top)
  return `M${x} ${bottom} V${top + r} Q${x} ${top} ${x + r} ${top} H${x + width - r} Q${x + width} ${top} ${x + width} ${top + r} V${bottom} Z`
}

function hourRange(index: number) {
  return `${hourLabel(index)} to ${hourLabel(index + 1)}`
}

export function ChewingChart({ cow }: { cow: MonitoredCow }) {
  const [active, setActive] = useState<number | null>(null)
  const titleId = useId()
  const plotRef = useRef<HTMLDivElement>(null)
  const width = Math.max(MIN_W, useElementWidth(plotRef, DEFAULT_W))
  const plotWidth = width - M.left - M.right
  const band = plotWidth / cow.chewing.length
  const barWidth = Math.min(24, band - GAP)
  const drop = overnightDrop(cow)
  const midnightIndex = 24 - CHART_START_HOUR

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const last = cow.chewing.length - 1
    const current = active ?? -1
    const next =
      event.key === 'ArrowRight'
        ? Math.min(current + 1, last)
        : event.key === 'ArrowLeft'
          ? Math.max(current - 1, 0)
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
  }

  const activeValue = active === null ? null : cow.chewing[active]

  return (
    <figure className={styles.figure}>
      <figcaption id={titleId} className={styles.caption}>
        Chewing minutes in each hour, 6 AM yesterday to 6 AM today
      </figcaption>

      <div
        ref={plotRef}
        className={styles.plot}
        tabIndex={0}
        role="group"
        aria-labelledby={titleId}
        aria-describedby={`${titleId}-help`}
        onKeyDown={handleKey}
        onBlur={() => setActive(null)}
        onPointerLeave={() => setActive(null)}
      >
        <p id={`${titleId}-help`} className="visually-hidden">
          Use the left and right arrow keys to read each hour.
        </p>
        <svg
          viewBox={`0 0 ${width} ${H}`}
          className={styles.svg}
          aria-hidden="true"
          focusable="false"
        >
          {/* After-midnight window, marked when the collar raised an alert */}
          {drop > 0 && cow.alert && (
            <g>
              <rect
                x={M.left + midnightIndex * band}
                y={M.top}
                width={(cow.chewing.length - midnightIndex) * band}
                height={PLOT_H}
                fill="rgb(236 211 154 / 0.08)"
              />
              <text x={M.left + plotWidth} y={M.top - 12} textAnchor="end" className={styles.note}>
                After midnight: {drop}% less than usual
              </text>
            </g>
          )}

          {Y_TICKS.map((tick) => (
            <g key={tick}>
              <path d={`M${M.left} ${y(tick)} H${M.left + plotWidth}`} className={styles.grid} />
              <text x={M.left - 8} y={y(tick) + 4} textAnchor="end" className={styles.tick}>
                {tick}
              </text>
            </g>
          ))}

          {cow.chewing.map((value, index) => (
            <path
              key={index}
              d={columnPath(M.left + index * band + (band - barWidth) / 2, barWidth, value)}
              className={index === active ? styles.barActive : styles.bar}
            />
          ))}

          {/* Her usual rate: a reference line over the columns, named at its end */}
          <path
            d={`M${M.left} ${y(cow.usual)} H${M.left + plotWidth}`}
            className={styles.reference}
          />
          <text x={M.left + 4} y={y(cow.usual) - 6} className={styles.referenceLabel}>
            Her usual, {cow.usual} min
          </text>

          {[0, 6, 12, 18, 24].map((index) => (
            <text
              key={index}
              x={M.left + index * band}
              y={H - 8}
              textAnchor={index === 0 ? 'start' : index === 24 ? 'end' : 'middle'}
              className={styles.tick}
            >
              {hourLabel(index)}
            </text>
          ))}

          {/* Hit areas: the whole column height of each hour, wider than the bar */}
          {cow.chewing.map((_, index) => (
            <rect
              key={index}
              x={M.left + index * band}
              y={M.top}
              width={band}
              height={PLOT_H}
              fill="transparent"
              onPointerEnter={() => setActive(index)}
              onPointerMove={() => setActive(index)}
            />
          ))}
        </svg>

        {active !== null && activeValue !== null && (
          <div
            className={styles.tooltip}
            style={{
              left: `${((M.left + (active + 0.5) * band) / width) * 100}%`,
              top: `${(y(activeValue) / H) * 100}%`,
            }}
          >
            <strong>{activeValue} min</strong>
            <span>{hourRange(active)}</span>
          </div>
        )}
        <p className="visually-hidden" aria-live="polite">
          {active !== null && activeValue !== null
            ? `${hourRange(active)}: ${activeValue} minutes`
            : ''}
        </p>
      </div>

      <details className={styles.table}>
        <summary>Show these numbers as a table</summary>
        <table>
          <caption className="visually-hidden">
            {cow.name}’s chewing minutes in each hour. Her usual is {cow.usual} minutes an hour.
          </caption>
          <thead>
            <tr>
              <th scope="col">Hour</th>
              <th scope="col">Chewing minutes</th>
            </tr>
          </thead>
          <tbody>
            {cow.chewing.map((value, index) => (
              <tr key={index}>
                <th scope="row">{hourRange(index)}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
