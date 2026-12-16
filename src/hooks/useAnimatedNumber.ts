import { useEffect, useRef, useState } from 'react'

/**
 * Smoothly tweens a displayed number toward `target` whenever it changes
 * (350ms cubic ease-out). Starts at the target so prerendered HTML shows
 * the real value; reduced-motion users get the target instantly.
 */
export function useAnimatedNumber(target: number, duration = 350): number {
  const [display, setDisplay] = useState(target)
  const currentRef = useRef(target)
  const rafRef = useRef<number>(0)

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reducedMotion) {
      currentRef.current = target
      return
    }
    const from = currentRef.current
    if (from === target) return
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      const v = from + (target - from) * eased
      currentRef.current = v
      setDisplay(v)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration, reducedMotion])

  // Reduced-motion users get the target immediately, computed at render
  // time instead of via a state sync in the effect above.
  return reducedMotion ? target : display
}
