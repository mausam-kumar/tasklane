export function FilterBar({ query, onQuery }: {
  query: string
  onQuery: (query: string) => void
}) {
  return (
    <input
      value={query}
      onChange={e => onQuery(e.target.value)}
      placeholder="Filter"
    />
  )
}
