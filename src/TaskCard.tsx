import { useState, type RefObject } from 'react'
import type { Status, Task } from './tasks'
import { CommentBox } from './CommentBox'
import { Tooltip } from './Tooltip'

export function TaskCard({
  number, task, onMove, onDelete, onToggleItem, onEdit,
  cards,
}: {
  number: number
  task: Task
  onMove: (status: Status) => void
  onDelete: () => void
  onToggleItem: (itemId: string) => void
  onEdit: () => void
  cards: RefObject<Map<string, HTMLLIElement>>
}) {
  console.log('TaskCard rendered:', task.title)
  const [votes, setVotes] = useState(0)
  const [tipAt, setTipAt] =
    useState<DOMRect | null>(null)

  return (
    <li ref={(node: HTMLLIElement) => {
      cards.current.set(task.id, node)
      return () => {
        cards.current.delete(task.id)
      }
    }} data-title={task.title}>
      <select
        value={task.status}
        onChange={e => onMove(e.target.value as Status)}
      >
        <option value="todo">To do</option>
        <option value="doing">Doing</option>
        <option value="done">Done</option>
      </select>
      #{number}{' '}
      <span
        onMouseEnter={e => {
          const title = e.currentTarget
          setTipAt(title.getBoundingClientRect())
        }}
        onMouseLeave={() => setTipAt(null)}
      >
        {task.title}
      </span>{' '}
      <CommentBox />
      {tipAt && (
        <Tooltip
          anchor={tipAt}
          text={`${task.items.length} checklist items`}
        />
      )}
      <button onClick={() => setVotes(votes + 1)}>
        Votes: {votes}
      </button>
      <button onClick={onDelete}>Delete</button>
      <button onClick={onEdit}>Edit</button>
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
