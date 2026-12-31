import { describe, expect, it } from 'vitest'
import { batches, normaliseCode, sampleCodes, traceBatch, traceError } from './trace'

describe('normaliseCode', () => {
  it.each([
    ['HB-0412-A1', 'HB-0412-A1'],
    ['hb-0412-a1', 'HB-0412-A1'],
    ['HB0412A1', 'HB-0412-A1'],
    [' hb 0412 b2 ', 'HB-0412-B2'],
  ])('reads %j as %s', (typed, code) => {
    expect(normaliseCode(typed)).toBe(code)
  })

  it.each(['', 'HB-412-A1', 'XX-0412-A1', 'HB-0412-AA', 'milk'])('rejects %j', (typed) => {
    expect(normaliseCode(typed)).toBeNull()
  })
})

describe('traceBatch', () => {
  it('finds every sample code', () => {
    sampleCodes.forEach((code) => {
      const result = traceBatch(code)
      expect(result.status).toBe('found')
      expect(traceError(result)).toBeNull()
    })
  })

  it('keeps each batch’s times in the order they happen', () => {
    batches.forEach((batch) => {
      const times = [
        batch.milkedAt,
        batch.chilledAt,
        batch.testedAt,
        batch.packedAt,
        batch.vanLeftAt,
      ]
      expect([...times].sort((a, b) => a - b)).toEqual(times)
    })
  })

  it('explains each kind of failed lookup', () => {
    expect(traceError(traceBatch('   '))).toMatch(/Type the batch code/)
    expect(traceError(traceBatch('hello'))).toMatch(/Batch codes look like HB-0412-A1/)
    expect(traceError(traceBatch('hb 0101 z9'))).toBe(
      'We couldn’t find batch HB-0101-Z9. Check the code on the top seal of the pouch and try again.',
    )
  })
})
