export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'] as const
export const CATEGORIES = ['Hardware', 'Software', 'Network', 'Access'] as const

export type Priority = (typeof PRIORITIES)[number]
export type Category = (typeof CATEGORIES)[number]
export type TicketStatus = 'Open'

export type Page =
  | 'landing'
  | 'services'
  | 'industries'
  | 'certifications'
  | 'create'
  | 'dashboard'

/** Data captured by the Create Ticket form. */
export interface TicketInput {
  requesterName: string
  title: string
  description: string
  priority: Priority
  category: Category
}

/** A submitted ticket, held in memory (React state) only. */
export interface Ticket extends TicketInput {
  id: string
  number: number
  status: TicketStatus
  createdAt: string
}
