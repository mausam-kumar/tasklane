export type Item = {
  id: string
  text: string
  done: boolean
}

export type Task = {
  id: string
  title: string
  done: boolean
  items: Item[]
}

export const TASKS: Task[] = [
  { id: 't1', title: 'Write the plan', done: false,
    items: [
      { id: 'c1', text: 'List the steps', done: false },
      { id: 'c2', text: 'Pick a date', done: false },
    ] },
  { id: 't2', title: 'Build the demo', done: false,
    items: [{ id: 'c3', text: 'Set up', done: false }] },
  { id: 't3', title: 'Record the video', done: false,
    items: [] },
]
