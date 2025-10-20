import { useRef, useCallback } from 'react'

export default function useRafThrottle(fn){
  const frame = useRef(0)
  const lastArgs = useRef(null)

  const cb = useCallback((...args) => {
    lastArgs.current = args
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      fn(...(lastArgs.current || []))
    })
  }, [fn])

  return cb
}
