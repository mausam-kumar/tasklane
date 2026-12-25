import {
  Fragment,
  type FragmentInstance,
  type RefObject,
} from 'react'
import type { Status, Task } from './tasks'
import { TaskCard } from './TaskCard'

function watchCards(group: FragmentInstance) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const el = entry.target
      console.log('seen:', el.getAttribute('data-title'))
      observer.unobserve(el)
    }
  })
  group.observeUsing(observer)
  return () => group.unobserveUsing(observer)
}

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
      <Fragment ref={watchCards}>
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
      </Fragment>
    </ul>
  )
}
