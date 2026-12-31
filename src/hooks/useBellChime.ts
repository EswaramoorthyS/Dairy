import { useCallback, useRef } from 'react'

/**
 * Plays a short cowbell chime, made with the Web Audio API (no sound file).
 * Only ever call it from a click: browsers block sound that isn't user-started.
 */
export function useBellChime() {
  const contextRef = useRef<AudioContext | null>(null)

  return useCallback(() => {
    if (typeof window.AudioContext !== 'function') return
    contextRef.current ??= new window.AudioContext()
    const context = contextRef.current
    const now = context.currentTime

    // A bell is a few bright partials that fade quickly
    const partials: Array<[frequency: number, volume: number]> = [
      [587, 0.16],
      [845, 0.11],
      [1320, 0.05],
    ]
    for (const [frequency, volume] of partials) {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'triangle'
      oscillator.frequency.value = frequency
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(volume, now + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start(now)
      oscillator.stop(now + 1.5)
    }
  }, [])
}
