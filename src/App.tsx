import { useState } from 'react'

export default function App() {
  return <Board />
}

function Board() {
  console.log('Board rendered')
  const [likes, setLikes] = useState(0)
  return (
    <main>
      <h1>Tasklane</h1>
      <button onClick={() => setLikes(likes + 1)}>
        Likes: {likes}
      </button>
      <TaskList />
    </main>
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
  return <li>{title} <input placeholder="Note" /></li>
}
