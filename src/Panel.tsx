import { useState, type ReactNode } from 'react'
import { saveLike } from './api'

export function Panel({ children }: {
  children: ReactNode
}) {
  console.log('Panel rendered')
  const [likes, setLikes] = useState(0)

  async function handleLike() {
    await saveLike()
    setLikes(l => l + 1)
  }

  return (
    <section>
      <button onClick={handleLike}>
        Likes: {likes}
      </button>
      <button onClick={() => setLikes(0)}>Reset</button>
      {children}
    </section>
  )
}
