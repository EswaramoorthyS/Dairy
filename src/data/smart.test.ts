import { describe, expect, it } from 'vitest'
import {
  CHART_START_HOUR,
  formatDuration,
  hourLabel,
  monitoredCows,
  overnightDrop,
  totalMinutes,
} from './smart'

describe('formatDuration', () => {
  it.each([
    [60, '1 h'],
    [125, '2 h 5 min'],
    [590, '9 h 50 min'],
    [0, '0 h'],
  ])('shows %i minutes as %s', (minutes, text) => {
    expect(formatDuration(minutes)).toBe(text)
  })
})

describe('hourLabel', () => {
  it('counts hours from 6 AM yesterday', () => {
    expect(CHART_START_HOUR).toBe(6)
    expect(hourLabel(0)).toBe('6 AM')
    expect(hourLabel(6)).toBe('12 PM')
    expect(hourLabel(18)).toBe('12 AM')
    expect(hourLabel(23)).toBe('5 AM')
    expect(hourLabel(24)).toBe('6 AM')
  })
})

describe('monitored cows', () => {
  it('has a full day of chewing for each cow', () => {
    monitoredCows.forEach((cow) => {
      expect(cow.chewing).toHaveLength(24)
      expect(totalMinutes(cow.chewing)).toBeGreaterThan(0)
    })
  })

  it('shows a big overnight drop only for the cow with an alert', () => {
    const [moti, ...others] = monitoredCows
    expect(moti.alert).toBeDefined()
    // Midnight to 6 AM: 16, 14, 12, 15, 18, 21 is 16 an hour, against her usual 30
    expect(overnightDrop(moti)).toBe(47)
    others.forEach((cow) => {
      expect(cow.alert).toBeUndefined()
      expect(overnightDrop(cow)).toBe(0)
    })
  })
})
