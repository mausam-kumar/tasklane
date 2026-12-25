import {
  useImperativeHandle,
  useRef,
  type Ref,
} from 'react'

export type TextInputHandle = {
  focus: () => void
}

export function TextInput({
  ref, value, onChange, placeholder,
}: {
  ref: Ref<TextInputHandle>
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus()
    },
  }))

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}
