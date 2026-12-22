import { useState, type ReactNode } from 'react'

export default function App() {
  return <Board />
}

function Board() {
  console.log('Board rendered')
  return (
    <main>
      <h1>Tasklane</h1>
      <Panel>
        <TaskList />
      </Panel>
    </main>
  )
}

function Panel({ children }: { children: ReactNode }) {
  console.log('Panel rendered')
  const [likes, setLikes] = useState(0)

  function handleLike() {
    const next = likes + 1
    setLikes(next)
    setTimeout(() => {
      console.log('timer sees', likes)
    }, 3000)
  }

  function handleAddThree() {
    setLikes(l => l + 1)
    setLikes(l => l + 1)
    setLikes(l => l + 1)
  }

  return (
    <section>
      <button onClick={handleLike}>
        Likes: {likes}
      </button>
      <button onClick={handleAddThree}>+3</button>
      <button onClick={() => setLikes(0)}>Reset</button>
      {children}
    </section>
  )
}

function TaskList() {
  console.log('TaskList rendered')
  return (
    <ul>
      <TaskCard number={1} title="Write the plan" />
      <TaskCard number={2} title="Build the demo" />
      <TaskCard number={3} title="Record the video" />
    </ul>
  )
}

function TaskCard({ number, title }: {
  number: number
  title: string
}) {
  console.log('TaskCard rendered:', title)
  const [votes, setVotes] = useState(0)
  return (
    <li>
      #{number} {title} <input placeholder="Note" />
      <button onClick={() => setVotes(votes + 1)}>
        Votes: {votes}
      </button>
    </li>
  )
}
