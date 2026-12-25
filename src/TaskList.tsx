import type { RefObject } from 'react'
import type { Status, Task } from './tasks'
import { TaskCard } from './TaskCard'

export function TaskList({
  tasks, onMove, onDelete, onToggleItem, onEdit, cards,
}: {
  tasks: Task[]
  onMove: (id: string, status: Status) => void
  onDelete: (id: string) => void
  onToggleItem: (id: string, itemId: string) => void
  onEdit: (id: string) => void
  cards: RefObject<Map<string, HTMLLIElement>>
}) {
  console.log('TaskList rendered')
  return (
    <ul>
      {tasks.map((task, i) => (
        <TaskCard
          key={task.id}
          number={i + 1}
          task={task}
          onMove={status => onMove(task.id, status)}
          onDelete={() => onDelete(task.id)}
          onToggleItem={itemId =>
            onToggleItem(task.id, itemId)
          }
          onEdit={() => onEdit(task.id)}
          cards={cards}
        />
      ))}
    </ul>
  )
}
