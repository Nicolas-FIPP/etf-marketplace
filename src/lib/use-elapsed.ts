import { useEffect, useState } from 'react'

export function useElapsed(delay: number) {
  const [elapsed, setElapsed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setElapsed(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return elapsed
}
