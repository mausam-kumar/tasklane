import { useState } from 'react'
import { TASKS, type Status, type Task } from './tasks'
import { Panel } from './Panel'
import { TaskList } from './TaskList'
import { TaskEditor } from './TaskEditor'
import { FilterBar } from './FilterBar'

const COLUMNS: [Status, string][] = [
  ['todo', 'To do'],
  ['doing', 'Doing'],
  ['done', 'Done'],
]

export function Board() {
  console.log('Board rendered')
  const [tasks, setTasks] = useState(TASKS)
  const [text, setText] = useState('')
  const [hideDone, setHideDone] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] =
    useState<string | null>(null)

  function handleAdd() {
    const task: Task = {
      id: crypto.randomUUID(),
      title: text,
      status: 'todo',
      items: [],
    }
    setTasks([...tasks, task])
    setText('')
  }

  function move(id: string, status: Status) {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status } : t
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

  function rename(id: string, title: string) {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, title } : t
    ))
  }

  function remove(id: string) {
    setTasks(tasks.filter(t => t.id !== id))
  }

  function sortByTitle() {
    setTasks(tasks.toSorted((a, b) =>
      a.title.localeCompare(b.title)
    ))
  }

  const doneCount =
    tasks.filter(t => t.status === 'done').length
  const shown = hideDone
    ? tasks.filter(t => t.status !== 'done')
    : tasks
  const found = shown.filter(t =>
    t.title.toLowerCase().includes(query.toLowerCase())
  )
  const inColumn = (status: Status) =>
    found.filter(t => t.status === status)
  const selected = tasks.find(t => t.id === selectedId)

  return (
    <main>
      <h1>Tasklane</h1>
      <p>{doneCount} of {tasks.length} done</p>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <button onClick={sortByTitle}>Sort A-Z</button>
      <button onClick={() => setHideDone(!hideDone)}>
        {hideDone ? 'Show done' : 'Hide done'}
      </button>
      <FilterBar query={query} onQuery={setQuery} />
      {selected && (
        <TaskEditor
          key={selectedId}
          task={selected}
          onSave={title => rename(selected.id, title)}
        />
      )}
      <Panel>
        {COLUMNS.map(([status, title]) => (
          <div key={status}>
            <h2>{title}</h2>
            <TaskList
              tasks={inColumn(status)}
              onMove={move}
              onDelete={remove}
              onToggleItem={toggleItem}
              onEdit={setSelectedId}
            />
          </div>
        ))}
      </Panel>
    </main>
  )
}
