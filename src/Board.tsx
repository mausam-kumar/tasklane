import { useEffect, useReducer, useState } from 'react'
import { type Status } from './tasks'
import { tasksReducer } from './tasksReducer'
import { Panel } from './Panel'
import { TaskList } from './TaskList'
import { TaskEditor } from './TaskEditor'
import { FilterBar } from './FilterBar'
import { fetchTasks, type BoardId } from './api'

const COLUMNS: [Status, string][] = [
  ['todo', 'To do'],
  ['doing', 'Doing'],
  ['done', 'Done'],
]

type FetchStatus = 'loading' | 'ready' | 'error'

export function Board() {
  console.log('Board rendered')
  const [tasks, dispatch] = useReducer(tasksReducer, [])
  const [text, setText] = useState('')
  const [hideDone, setHideDone] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] =
    useState<string | null>(null)
  const [boardId, setBoardId] =
    useState<BoardId>('work')
  const [fetchStatus, setFetchStatus] =
    useState<FetchStatus>('loading')
  const [attempt, setAttempt] = useState(0)

  function chooseBoard(id: BoardId) {
    setBoardId(id)
    setFetchStatus('loading')
  }

  function retry() {
    setFetchStatus('loading')
    setAttempt(a => a + 1)
  }

  function handleAdd() {
    dispatch({
      type: 'added',
      id: crypto.randomUUID(),
      title: text,
    })
    setText('')
  }

  function move(id: string, status: Status) {
    dispatch({ type: 'moved', id, status })
  }

  function toggleItem(id: string, itemId: string) {
    dispatch({ type: 'itemToggled', id, itemId })
  }

  function rename(id: string, title: string) {
    dispatch({ type: 'renamed', id, title })
  }

  function remove(id: string) {
    dispatch({ type: 'deleted', id })
  }

  function clearDone() {
    dispatch({ type: 'cleared' })
  }

  function sortByTitle() {
    dispatch({ type: 'sorted' })
  }

  const doneCount =
    tasks.filter(t => t.status === 'done').length
  const open = tasks.length - doneCount

  useEffect(() => {
    document.title = `(${open}) Tasklane`
    console.log('title effect')
  }, [open])

  useEffect(() => {
    const controller = new AbortController()
    fetchTasks(boardId, controller.signal)
      .then(data => {
        dispatch({ type: 'loaded', tasks: data })
        setFetchStatus('ready')
      })
      .catch(() => {
        if (controller.signal.aborted) return
        setFetchStatus('error')
      })
    return () => {
      controller.abort()
    }
  }, [boardId, attempt])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === '/') setHideDone(h => !h)
    }
    window.addEventListener('keydown', onKey)
    console.log('shortcut on')
    return () => {
      window.removeEventListener('keydown', onKey)
      console.log('shortcut off')
    }
  }, [])

  const shown = hideDone
    ? tasks.filter(t => t.status !== 'done')
    : tasks
  const found = shown.filter(t =>
    t.title.toLowerCase().includes(query.toLowerCase())
  )
  const inColumn = (status: Status) =>
    found.filter(t => t.status === status)
  const selected = tasks.find(t => t.id === selectedId)
  const ready = fetchStatus === 'ready'
  const visibleCount = found.length

  return (
    <main>
      <h1>Tasklane: {boardId}</h1>
      <button
        disabled={boardId === 'work'}
        onClick={() => chooseBoard('work')}
      >
        Work
      </button>
      <button
        disabled={boardId === 'home'}
        onClick={() => chooseBoard('home')}
      >
        Home
      </button>
      <p>{doneCount} of {tasks.length} done</p>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <button onClick={sortByTitle}>Sort A-Z</button>
      <button onClick={clearDone}>Clear done</button>
      <button onClick={() => setHideDone(!hideDone)}>
        {hideDone ? 'Show done' : 'Hide done'}
      </button>
      <FilterBar query={query} onQuery={setQuery} />
      <p>Showing {visibleCount} of {tasks.length}</p>
      {selected && (
        <TaskEditor
          key={selectedId}
          task={selected}
          onSave={title => rename(selected.id, title)}
        />
      )}
      {fetchStatus === 'loading' && <p>Loading…</p>}
      {fetchStatus === 'error' && (
        <p>
          Could not load the board.{' '}
          <button onClick={retry}>Retry</button>
        </p>
      )}
      <Panel>
        {ready && COLUMNS.map(([status, title]) => (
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
