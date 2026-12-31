import { Pond, WindTurbine } from '@/components/scene'
import { farmLoop } from '@/data/smart'
import styles from './FarmLoop.module.css'

const CX = 200
const CY = 200
const R = 140

function nodePoint(index: number) {
  const angle = ((-90 + index * (360 / farmLoop.length)) * Math.PI) / 180
  return { x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) }
}

/** "Sun, dung and water go round": the farm's feed and energy loop, plus its power and water. */
export function FarmLoop() {
  return (
    <div className={styles.layout}>
      <div className={styles.loop}>
        <svg className={styles.ring} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke="rgb(248 250 251 / 0.18)"
            strokeWidth="14"
          />
          <circle
            className={styles.flow}
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke="var(--c-brass-soft)"
            strokeWidth="3"
            strokeDasharray="2 14"
            strokeLinecap="round"
          />
          {farmLoop.map((step, index) => {
            const { x, y } = nodePoint(index)
            return (
              <g key={step.id}>
                <circle
                  cx={x}
                  cy={y}
                  r="24"
                  fill="var(--c-brass)"
                  stroke="var(--c-pasture)"
                  strokeWidth="5"
                />
                <text x={x} y={y + 7} textAnchor="middle" className={styles.number}>
                  {index + 1}
                </text>
              </g>
            )
          })}
          <text x={CX} y={CY - 4} textAnchor="middle" className={styles.centre}>
            Nothing
          </text>
          <text x={CX} y={CY + 20} textAnchor="middle" className={styles.centre}>
            wasted
          </text>
        </svg>
        <ol className={styles.steps}>
          {farmLoop.map((step) => (
            <li key={step.id}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.notes}>
        <div className={styles.note}>
          <WindTurbine className={styles.turbine} />
          <div>
            <h3 className={styles.noteTitle}>Sun and wind</h3>
            <p>
              180 kW of solar panels and a small wind turbine give us six in every ten units of the
              power we use.
            </p>
          </div>
        </div>
        <div className={styles.note}>
          <Pond className={styles.pond} />
          <div>
            <h3 className={styles.noteTitle}>Water</h3>
            <p>
              Wash water runs through the reed-bed pond and back onto the fields. Seven in every ten
              litres are used again.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
