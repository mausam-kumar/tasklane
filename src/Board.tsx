import {
  useEffect,
  useEffectEvent,
  useReducer,
  useRef,
  useState,
} from 'react'
import { flushSync } from 'react-dom'
import { type Status, type Task } from './tasks'
import {
  tasksReducer,
  type Action,
} from './tasksReducer'
import { Panel } from './Panel'
import { TaskList } from './TaskList'
import { TaskEditor } from './TaskEditor'
import { FilterBar } from './FilterBar'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useDebounce } from './hooks/useDebounce'
import { useOnlineStatus } from './hooks/useOnlineStatus'
import { useInView } from './hooks/useInView'
import {
  TextInput,
  type TextInputHandle,
} from './TextInput'
import {
  fetchTasks,
  saveTasks,
  logVisit,
  type BoardId,
} from './api'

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
  const [hideDone, setHideDone] =
    useLocalStorage('hide-done', false)
  const [query, setQuery] = useState('')
  const search = useDebounce(query, 300)
  const online = useOnlineStatus()
  const [topRef, atTop] =
    useInView<HTMLHeadingElement>()
  const [selectedId, setSelectedId] =
    useState<string | null>(null)
  const [boardId, setBoardId] =
    useState<BoardId>('work')
  const [fetchStatus, setFetchStatus] =
    useState<FetchStatus>('loading')
  const [attempt, setAttempt] = useState(0)
  const [deleted, setDeleted] =
    useState<Task | null>(null)
  const timer = useRef(0)
  const inputRef = useRef<TextInputHandle>(null)
  const cards = useRef(new Map<string, HTMLLIElement>())

  function chooseBoard(id: BoardId) {
    setBoardId(id)
    setFetchStatus('loading')
    setQuery('')
  }

  function retry() {
    setFetchStatus('loading')
    setAttempt(a => a + 1)
  }

  function change(action: Action) {
    dispatch(action)
    saveTasks(boardId, tasksReducer(tasks, action))
  }

  function handleAdd() {
    const id = crypto.randomUUID()
    flushSync(() => {
      change({
        type: 'added',
        id,
        title: text,
      })
    })
    setText('')
    inputRef.current?.focus()
    cards.current.get(id)?.scrollIntoView()
  }

  function move(id: string, status: Status) {
    change({ type: 'moved', id, status })
  }

  function toggleItem(id: string, itemId: string) {
    change({ type: 'itemToggled', id, itemId })
  }

  function rename(id: string, title: string) {
    change({ type: 'renamed', id, title })
  }

  function remove(id: string) {
    change({ type: 'deleted', id })
    setDeleted(tasks.find(t => t.id === id) ?? null)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setDeleted(null)
    }, 5000)
  }

  function undo() {
    if (!deleted) return
    clearTimeout(timer.current)
    change({ type: 'restored', task: deleted })
    setDeleted(null)
  }

  function clearDone() {
    change({ type: 'cleared' })
  }

  function sortByTitle() {
    change({ type: 'sorted' })
  }

  const doneCount =
    tasks.filter(t => t.status === 'done').length
  const open = tasks.length - doneCount

  useEffect(() => {
    document.title = `(${open}) Tasklane`
    console.log('title effect')
  }, [open])

  const onLoaded = useEffectEvent((id: BoardId) => {
    logVisit(id, hideDone)
  })

  useEffect(() => {
    const controller = new AbortController()
    fetchTasks(boardId, controller.signal)
      .then(data => {
        dispatch({ type: 'loaded', tasks: data })
        setFetchStatus('ready')
        onLoaded(boardId)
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
  }, [setHideDone])

  const shown = hideDone
    ? tasks.filter(t => t.status !== 'done')
    : tasks
  const found = shown.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  )
  const inColumn = (status: Status) =>
    found.filter(t => t.status === status)
  const selected = tasks.find(t => t.id === selectedId)
  const ready = fetchStatus === 'ready'
  const visibleCount = found.length

  return (
    <main>
      <h1 ref={topRef}>Tasklane: {boardId}</h1>
      {!online && <p>Offline</p>}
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
      <TextInput
        ref={inputRef}
        value={text}
        onChange={setText}
        placeholder="New task"
      />
      <button onClick={handleAdd}>Add</button>
      <button onClick={sortByTitle}>Sort A-Z</button>
      <button onClick={clearDone}>Clear done</button>
      <button onClick={() => setHideDone(!hideDone)}>
        {hideDone ? 'Show done' : 'Hide done'}
      </button>
      <FilterBar query={query} onQuery={setQuery} />
      <p>Showing {visibleCount} of {tasks.length}</p>
      {deleted && (
        <p>
          Deleted: {deleted.title}{' '}
          <button onClick={undo}>Undo</button>
        </p>
      )}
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
              cards={cards}
            />
          </div>
        ))}
      </Panel>
      {!atTop && (
        <button
          style={{ position: 'sticky', bottom: 20 }}
          onClick={() => scrollTo(0, 0)}
        >
          Top
        </button>
      )}
    </main>
  )
}
