import type { Task } from './tasks'
import { TaskCard } from './TaskCard'

export function TaskList({
  tasks, onToggle, onDelete, onToggleItem, onEdit,
}: {
  tasks: Task[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onToggleItem: (id: string, itemId: string) => void
  onEdit: (id: string) => void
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
          onEdit={() => onEdit(task.id)}
        />
      ))}
    </ul>
  )
}
