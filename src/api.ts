// A fake server: it answers after 800 milliseconds.
export async function saveLike() {
  await new Promise(resolve => setTimeout(resolve, 800))
  console.log('like saved')
}

import { TASKS, type Task } from './tasks'

export type BoardId = 'work' | 'home'

const BOARDS: Record<BoardId, Task[]> = {
  work: TASKS,
  home: [
    { id: 'h1', title: 'Buy milk', status: 'todo',
      items: [] },
    { id: 'h2', title: 'Fix the tap', status: 'doing',
      items: [] },
  ],
}

const DELAY = { work: 500, home: 1500 }

export function fetchTasks(
  boardId: BoardId,
  signal: AbortSignal,
) {
  console.log('server: GET', boardId)
  return new Promise<Task[]>((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.onabort = null
      if (!navigator.onLine) {
        console.log('server: failed', boardId)
        reject(new Error('You are offline'))
        return
      }
      console.log('server: answered', boardId)
      resolve(structuredClone(BOARDS[boardId]))
    }, DELAY[boardId])
    signal.onabort = () => {
      clearTimeout(timer)
      console.log('server: cancelled', boardId)
      reject(signal.reason)
    }
  })
}

export function saveTasks(
  boardId: BoardId,
  tasks: Task[],
) {
  const count = tasks.length
  console.log('server: PUT', boardId, count, 'tasks')
  BOARDS[boardId] = structuredClone(tasks)
}

export function logVisit(
  boardId: BoardId,
  hideDone: boolean,
) {
  console.log('analytics: visit', boardId, hideDone)
}
