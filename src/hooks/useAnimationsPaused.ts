import { useSyncExternalStore } from 'react'

/*
 * The site-wide "Pause animations" setting (WCAG 2.2.2: looping movement that
 * lasts more than 5 seconds needs a way to pause it). The choice is kept in
 * localStorage, so it holds on every page and on the next visit. While paused,
 * the `scene-paused` class on <html> stops every CSS animation (see global.css).
 */
const STORAGE_KEY = 'hundred-bells:animations-paused'
const PAUSED_CLASS = 'scene-paused'
const listeners = new Set<() => void>()

function readStored() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    // Storage can be blocked (private modes, strict settings): just don't remember
    return false
  }
}

let paused = typeof window !== 'undefined' && readStored()

function applyClass() {
  document.documentElement.classList.toggle(PAUSED_CLASS, paused)
}

if (typeof document !== 'undefined') applyClass()

export function setAnimationsPaused(next: boolean) {
  paused = next
  try {
    window.localStorage.setItem(STORAGE_KEY, String(next))
  } catch {
    // See readStored
  }
  applyClass()
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Whether the visitor has paused the looping animations, and a setter for it. */
export function useAnimationsPaused() {
  const value = useSyncExternalStore(
    subscribe,
    () => paused,
    () => false,
  )
  return [value, setAnimationsPaused] as const
}
