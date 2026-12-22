import { useState } from 'react'
import type { Task } from './tasks'
import { CommentBox } from './CommentBox'

export function TaskCard({
  number, task, onToggle, onDelete, onToggleItem,
  onEdit,
}: {
  number: number
  task: Task
  onToggle: () => void
  onDelete: () => void
  onToggleItem: (itemId: string) => void
  onEdit: () => void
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
      #{number} {task.title} <CommentBox />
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
