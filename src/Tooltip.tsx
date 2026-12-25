import { useLayoutEffect, useRef, useState } from 'react'

export function Tooltip({ anchor, text }: {
  anchor: DOMRect
  text: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(anchor.bottom)

  useLayoutEffect(() => {
    const tip = ref.current
    if (!tip) return
    if (anchor.bottom + tip.offsetHeight > innerHeight) {
      setTop(anchor.top - tip.offsetHeight)
    }
  }, [anchor])

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        left: anchor.left,
        top,
        background: '#333',
        color: 'white',
        padding: 8,
      }}
    >
      {text}
    </div>
  )
}
