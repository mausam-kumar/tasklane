import { useState } from 'react'
import type { Task } from './tasks'

export function TaskEditor({ task, onSave }: {
  task: Task
  onSave: (title: string) => void
}) {
  const [draft, setDraft] = useState(task.title)
  return (
    <div>
      Editing: {task.title}{' '}
      <input
        value={draft}
        onChange={e => setDraft(e.target.value)}
      />
      <button onClick={() => onSave(draft)}>
        Save
      </button>
    </div>
  )
}
