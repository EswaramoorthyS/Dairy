import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { TourPinned } from './TourPinned'
import { TourStatic } from './TourStatic'

/**
 * The home page hero: a morning at the farm, from 4:00 AM milking to 7:00 AM delivery.
 * With "reduce motion" on, the scenes are shown one under another instead of panning.
 */
export function FarmTour() {
  const reduceMotion = usePrefersReducedMotion()
  return reduceMotion ? <TourStatic /> : <TourPinned />
}
