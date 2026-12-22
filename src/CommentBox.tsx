import { useState } from 'react'

export function CommentBox() {
  const [text, setText] = useState('')
  return (
    <input
      value={text}
      onChange={e => setText(e.target.value)}
      placeholder="Comment"
    />
  )
}
