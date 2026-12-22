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
  return (
    <section>
      <button onClick={() => setLikes(likes + 1)}>
        Likes: {likes}
      </button>
      <button onClick={() => setLikes(0)}>Reset</button>
      {children}
    </section>
  )
}

function TaskList() {
  console.log('TaskList rendered')
  return (
    <ul>
      <TaskCard title="Write the plan" />
      <TaskCard title="Build the demo" />
      <TaskCard title="Record the video" />
    </ul>
  )
}

function TaskCard({ title }: { title: string }) {
  console.log('TaskCard rendered:', title)
  const [votes, setVotes] = useState(0)
  return (
    <li>
      {title} <input placeholder="Note" />
      <button onClick={() => setVotes(votes + 1)}>
        Votes: {votes}
      </button>
    </li>
  )
}
