import { useState, type ReactNode } from 'react'
import { saveLike } from './api'

type Task = {
  id: string
  title: string
  done: boolean
}

const TASKS: Task[] = [
  { id: 't1', title: 'Write the plan', done: false },
  { id: 't2', title: 'Build the demo', done: false },
  { id: 't3', title: 'Record the video', done: false },
]

export default function App() {
  return <Board />
}

function Board() {
  console.log('Board rendered')
  const [tasks, setTasks] = useState(TASKS)
  const [text, setText] = useState('')

  function handleAdd() {
    const task = {
      id: crypto.randomUUID(),
      title: text,
      done: false,
    }
    setTasks([...tasks, task])
    setText('')
  }

  return (
    <main>
      <h1>Tasklane</h1>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <Panel>
        <TaskList tasks={tasks} />
      </Panel>
    </main>
  )
}

function Panel({ children }: { children: ReactNode }) {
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

function TaskList({ tasks }: { tasks: Task[] }) {
  console.log('TaskList rendered')
  return (
    <ul>
      {tasks.map((task, i) => (
        <TaskCard
          key={task.id}
          number={i + 1}
          task={task}
        />
      ))}
    </ul>
  )
}

function TaskCard({ number, task }: {
  number: number
  task: Task
}) {
  console.log('TaskCard rendered:', task.title)
  const [votes, setVotes] = useState(0)
  return (
    <li>
      #{number} {task.title} <input placeholder="Note" />
      <button onClick={() => setVotes(votes + 1)}>
        Votes: {votes}
      </button>
    </li>
  )
}
