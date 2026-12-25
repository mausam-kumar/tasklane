import { useCallback, useState } from 'react'

export function useInView<T extends Element>() {
  const [inView, setInView] = useState(false)

  const ref = useCallback((node: T) => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, inView] as const
}
