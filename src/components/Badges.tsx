import type { Category, Priority } from '../types/ticket'

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`badge badge--priority-${priority.toLowerCase()}`}>
      <span className="badge__dot" aria-hidden="true" />
      <span className="sr-only">Priority: </span>
      {priority}
    </span>
  )
}

export function CategoryBadge({ category }: { category: Category }) {
  return (
    <span className="badge badge--category">
      <span className="sr-only">Category: </span>
      {category}
    </span>
  )
}
