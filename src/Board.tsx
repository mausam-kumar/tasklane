import { useState } from 'react'
import { TASKS } from './tasks'
import { Panel } from './Panel'
import { TaskList } from './TaskList'
import { TaskEditor } from './TaskEditor'

export function Board() {
  console.log('Board rendered')
  const [tasks, setTasks] = useState(TASKS)
  const [text, setText] = useState('')
  const [previous, setPrevious] = useState(tasks)
  const [hideDone, setHideDone] = useState(false)
  const [selectedId, setSelectedId] =
    useState<string | null>(null)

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

  function undo() {
    setTasks(previous)
  }

  const doneCount = tasks.filter(t => t.done).length
  const shown = hideDone
    ? tasks.filter(t => !t.done)
    : tasks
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
      <button onClick={undo}>Undo</button>
      <button onClick={sortByTitle}>Sort A-Z</button>
      <button onClick={() => setHideDone(!hideDone)}>
        {hideDone ? 'Show done' : 'Hide done'}
      </button>
      {selected && (
        <TaskEditor
          key={selectedId}
          task={selected}
          onSave={title => rename(selected.id, title)}
        />
      )}
      <Panel>
        <TaskList
          tasks={shown}
          onToggle={toggle}
          onDelete={remove}
          onToggleItem={toggleItem}
          onEdit={setSelectedId}
        />
      </Panel>
    </main>
  )
}
