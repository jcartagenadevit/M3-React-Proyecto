import type { Page, Ticket } from '../types/ticket'
import Icon from '../components/Icon'
import { CategoryBadge, PriorityBadge } from '../components/Badges'
import './Dashboard.css'

interface DashboardProps {
  tickets: Ticket[]
  lastCreatedId: string | null
  onDismissNotice: () => void
  onNavigate: (page: Page) => void
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function formatTicketNumber(number: number): string {
  return `TF-${String(number).padStart(4, '0')}`
}

function Dashboard({ tickets, lastCreatedId, onDismissNotice, onNavigate }: DashboardProps) {
  const sorted = [...tickets].sort((a, b) => b.number - a.number)
  const lastCreated = tickets.find((ticket) => ticket.id === lastCreatedId)

  const stats = [
    { label: 'Total tickets', value: tickets.length, tone: 'total', icon: 'inbox' },
    {
      label: 'Open',
      value: tickets.filter((t) => t.status === 'Open').length,
      tone: 'open',
      icon: 'clock',
    },
    {
      label: 'Critical',
      value: tickets.filter((t) => t.priority === 'Critical').length,
      tone: 'critical',
      icon: 'alert',
    },
    {
      label: 'High priority',
      value: tickets.filter((t) => t.priority === 'High').length,
      tone: 'high',
      icon: 'shield',
    },
  ] as const

  return (
    <section className="dashboard container" aria-labelledby="dashboard-title">
      <header className="page-header dashboard__header">
        <div>
          <span className="section-eyebrow">Incident management</span>
          <h1 id="dashboard-title" className="page-header__title">
            Ticket Dashboard
          </h1>
          <p className="section-lead">
            Every ticket submitted in this session. Tickets are kept in memory and are cleared
            when the page reloads.
          </p>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => onNavigate('create')}>
          <Icon name="plus" size={18} />
          New Ticket
        </button>
      </header>

      {lastCreated && (
        <div className="alert alert--success" role="status">
          <Icon name="check" size={20} className="alert__icon" />
          <div className="alert__content">
            <p className="alert__title">Ticket submitted</p>
            <p>
              {formatTicketNumber(lastCreated.number)} &ldquo;{lastCreated.title}&rdquo; was
              created and is now open.
            </p>
          </div>
          <button
            type="button"
            className="alert__close"
            onClick={onDismissNotice}
            aria-label="Dismiss notification"
          >
            &times;
          </button>
        </div>
      )}

      <ul className="stats" aria-label="Ticket summary">
        {stats.map((stat) => (
          <li key={stat.label} className={`stat stat--${stat.tone}`}>
            <span className="stat__icon">
              <Icon name={stat.icon} size={20} />
            </span>
            <span className="stat__body">
              <span className="stat__value">{stat.value}</span>
              <span className="stat__label">{stat.label}</span>
            </span>
          </li>
        ))}
      </ul>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">
            <Icon name="inbox" size={32} />
          </span>
          <h2 className="empty-state__title">No tickets yet</h2>
          <p className="empty-state__text">
            When someone reports an issue, it will appear here with its priority and category.
          </p>
          <button type="button" className="btn btn--primary" onClick={() => onNavigate('create')}>
            <Icon name="plus" size={18} />
            Create your first ticket
          </button>
        </div>
      ) : (
        <>
          <h2 className="sr-only">Submitted tickets</h2>
          <ul className="ticket-list">
            {sorted.map((ticket) => (
              <li
                key={ticket.id}
                className={`ticket-card ticket-card--${ticket.priority.toLowerCase()}`}
              >
                <article aria-labelledby={`ticket-${ticket.id}-title`}>
                  <div className="ticket-card__top">
                    <span className="ticket-card__id">{formatTicketNumber(ticket.number)}</span>
                    <span className="badge badge--status">{ticket.status}</span>
                  </div>
                  <h3 id={`ticket-${ticket.id}-title`} className="ticket-card__title">
                    {ticket.title}
                  </h3>
                  <div className="ticket-card__badges">
                    <PriorityBadge priority={ticket.priority} />
                    <CategoryBadge category={ticket.category} />
                  </div>
                  <p className="ticket-card__description">{ticket.description}</p>
                  <dl className="ticket-card__meta">
                    <div>
                      <dt>
                        <Icon name="user" size={14} />
                        <span className="sr-only">Requester</span>
                      </dt>
                      <dd>{ticket.requesterName}</dd>
                    </div>
                    <div>
                      <dt>
                        <Icon name="clock" size={14} />
                        <span className="sr-only">Created</span>
                      </dt>
                      <dd>
                        <time dateTime={ticket.createdAt}>
                          {dateFormatter.format(new Date(ticket.createdAt))}
                        </time>
                      </dd>
                    </div>
                  </dl>
                </article>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

export default Dashboard
