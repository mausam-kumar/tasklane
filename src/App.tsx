import { useState, type ReactNode } from 'react'
import { saveLike } from './api'

type Item = { id: string; text: string; done: boolean }

type Task = {
  id: string
  title: string
  done: boolean
  items: Item[]
}

const TASKS: Task[] = [
  { id: 't1', title: 'Write the plan', done: false,
    items: [
      { id: 'c1', text: 'List the steps', done: false },
      { id: 'c2', text: 'Pick a date', done: false },
    ] },
  { id: 't2', title: 'Build the demo', done: false,
    items: [{ id: 'c3', text: 'Set up', done: false }] },
  { id: 't3', title: 'Record the video', done: false,
    items: [] },
]

export default function App() {
  return <Board />
}

function Board() {
  console.log('Board rendered')
  const [tasks, setTasks] = useState(TASKS)
  const [text, setText] = useState('')
  const [previous, setPrevious] = useState(tasks)

  function handleAdd() {
    const task = {
      id: crypto.randomUUID(),
      title: text,
      done: false,
      items: [],
    }
    setTasks([...tasks, task])
    setText('')
  }

  function toggle(id: string) {
    setPrevious(tasks)
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ))
  }

  function toggleItem(id: string, itemId: string) {
    const next = tasks.map(t => {
      if (t.id !== id) return t
      const items = t.items.map(i =>
        i.id === itemId ? { ...i, done: !i.done } : i
      )
      return { ...t, items }
    })
    setTasks(next)
  }

  function remove(id: string) {
    setTasks(tasks.filter(t => t.id !== id))
  }

  function sortByTitle() {
    setTasks(tasks.toSorted((a, b) =>
      a.title.localeCompare(b.title)
    ))
  }

  function undo() {
    setTasks(previous)
  }

  return (
    <main>
      <h1>Tasklane</h1>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <button onClick={undo}>Undo</button>
      <button onClick={sortByTitle}>Sort A-Z</button>
      <Panel>
        <TaskList
          tasks={tasks}
          onToggle={toggle}
          onDelete={remove}
          onToggleItem={toggleItem}
        />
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

function TaskList({
  tasks, onToggle, onDelete, onToggleItem,
}: {
  tasks: Task[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onToggleItem: (id: string, itemId: string) => void
}) {
  console.log('TaskList rendered')
  return (
    <ul>
      {tasks.map((task, i) => (
        <TaskCard
          key={task.id}
          number={i + 1}
          task={task}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
          onToggleItem={itemId =>
            onToggleItem(task.id, itemId)
          }
        />
      ))}
    </ul>
  )
}

function TaskCard({
  number, task, onToggle, onDelete, onToggleItem,
}: {
  number: number
  task: Task
  onToggle: () => void
  onDelete: () => void
  onToggleItem: (itemId: string) => void
}) {
  console.log('TaskCard rendered:', task.title)
  const [votes, setVotes] = useState(0)
  return (
    <li>
      <input
        type="checkbox"
        checked={task.done}
        onChange={onToggle}
      />
      #{number} {task.title} <input placeholder="Note" />
      <button onClick={() => setVotes(votes + 1)}>
        Votes: {votes}
      </button>
      <button onClick={onDelete}>Delete</button>
      <ul>
        {task.items.map(item => (
          <li key={item.id}>
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => onToggleItem(item.id)}
            />
            {item.text}
          </li>
        ))}
      </ul>
    </li>
  )
}
