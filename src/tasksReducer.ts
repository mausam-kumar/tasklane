import type { Status, Task } from './tasks'

export type Action =
  | { type: 'added'; id: string; title: string }
  | { type: 'moved'; id: string; status: Status }
  | { type: 'renamed'; id: string; title: string }
  | { type: 'deleted'; id: string }
  | { type: 'sorted' }
  | { type: 'itemToggled'; id: string; itemId: string }
  | { type: 'cleared' }
  | { type: 'loaded'; tasks: Task[] }
  | { type: 'restored'; task: Task }

export function tasksReducer(
  tasks: Task[],
  action: Action,
): Task[] {
  switch (action.type) {
    case 'added':
      return [...tasks, {
        id: action.id,
        title: action.title,
        status: 'todo',
        items: [],
      }]
    case 'moved':
      return tasks.map(t =>
        t.id === action.id
          ? { ...t, status: action.status }
          : t
      )
    case 'renamed':
      return tasks.map(t =>
        t.id === action.id
          ? { ...t, title: action.title }
          : t
      )
    case 'deleted':
      return tasks.filter(t => t.id !== action.id)
    case 'sorted':
      return tasks.toSorted((a, b) =>
        a.title.localeCompare(b.title)
      )
    case 'itemToggled':
      return tasks.map(t => {
        if (t.id !== action.id) return t
        const items = t.items.map(i =>
          i.id === action.itemId
            ? { ...i, done: !i.done }
            : i
        )
        return { ...t, items }
      })
    case 'cleared':
      return tasks.filter(t => t.status !== 'done')
    case 'loaded':
      return action.tasks
    case 'restored':
      return [...tasks, action.task]
    default: {
      const unhandled: never = action
      throw new Error('Unknown action: ' + unhandled)
    }
  }
}
