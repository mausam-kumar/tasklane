import { useState, type ReactNode } from 'react'
import { saveLike } from './api'
import { useOnlineStatus } from './hooks/useOnlineStatus'

export function Panel({ children }: {
  children: ReactNode
}) {
  console.log('Panel rendered')
  const [likes, setLikes] = useState(0)
  const online = useOnlineStatus()

  async function handleLike() {
    await saveLike()
    setLikes(l => l + 1)
  }

  return (
    <section>
      <button onClick={handleLike} disabled={!online}>
        Likes: {likes}
      </button>
      <button onClick={() => setLikes(0)}>Reset</button>
      {children}
    </section>
  )
}
