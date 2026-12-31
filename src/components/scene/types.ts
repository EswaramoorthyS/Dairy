/** Props shared by every farm illustration. */
export type IllustrationProps = {
  className?: string
  /** Give a label only when the drawing carries meaning; otherwise it is hidden from screen readers. */
  label?: string
  /** Seconds to offset the loops by, so a group of the same drawing doesn't move in sync. */
  delay?: number
  /** Set false to show the still pose with no loops. */
  animated?: boolean
  /** Mirror the drawing so it faces left. */
  flip?: boolean
}
