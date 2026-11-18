import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { CATEGORIES, PRIORITIES } from '../types/ticket'
import type { Category, Page, Priority, TicketInput } from '../types/ticket'
import Icon from '../components/Icon'
import { PriorityBadge } from '../components/Badges'
import './CreateTicket.css'

interface CreateTicketProps {
  onCreate: (input: TicketInput) => void
  onNavigate: (page: Page) => void
}

interface FormState {
  requesterName: string
  title: string
  description: string
  priority: Priority | ''
  category: Category | ''
}

type FieldName = keyof FormState
type FormErrors = Partial<Record<FieldName, string>>

const EMPTY_FORM: FormState = {
  requesterName: '',
  title: '',
  description: '',
  priority: '',
  category: '',
}

const FIELD_ORDER: FieldName[] = ['requesterName', 'title', 'description', 'priority', 'category']

const ERROR_MESSAGES: Record<FieldName, string> = {
  requesterName: 'Requester Name is required.',
  title: 'Issue Title is required.',
  description: 'Detailed Description is required.',
  priority: 'Select a priority.',
  category: 'Select a category.',
}

const PRIORITY_HINTS: Record<Priority, string> = {
  Low: 'Minor inconvenience, a workaround exists.',
  Medium: 'Degraded work for one user.',
  High: 'A team or key workflow is blocked.',
  Critical: 'Outage or security incident.',
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  for (const field of FIELD_ORDER) {
    if (form[field].trim() === '') {
      errors[field] = ERROR_MESSAGES[field]
    }
  }
  return errors
}

function CreateTicket({ onCreate, onNavigate }: CreateTicketProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})

  const errors = validate(form)
  const missingCount = Object.keys(errors).length
  const isValid = missingCount === 0

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleBlur(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const name = event.target.name as FieldName
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Guard again here: never create a ticket while a required field is empty.
    if (!isValid || form.priority === '' || form.category === '') {
      setTouched({ requesterName: true, title: true, description: true, priority: true, category: true })
      return
    }
    onCreate({
      requesterName: form.requesterName.trim(),
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      category: form.category,
    })
    setForm(EMPTY_FORM)
    setTouched({})
  }

  function handleReset() {
    setForm(EMPTY_FORM)
    setTouched({})
  }

  function errorFor(field: FieldName): string | undefined {
    return touched[field] ? errors[field] : undefined
  }

  function fieldProps(field: FieldName) {
    const error = errorFor(field)
    return {
      id: field,
      name: field,
      value: form[field],
      onChange: handleChange,
      onBlur: handleBlur,
      required: true,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${field}-error` : undefined,
      className: `field__control${error ? ' field__control--invalid' : ''}`,
    }
  }

  function renderError(field: FieldName) {
    const error = errorFor(field)
    return (
      <p id={`${field}-error`} className="field__error" aria-live="polite">
        {error && (
          <>
            <Icon name="alert" size={14} />
            {error}
          </>
        )}
      </p>
    )
  }

  return (
    <section className="create container" aria-labelledby="create-title">
      <header className="page-header">
        <span className="section-eyebrow">Service request</span>
        <h1 id="create-title" className="page-header__title">
          Create a Ticket
        </h1>
        <p className="section-lead">
          Tell us what is going wrong. All fields are required so a Level 2 technician can
          act on your request right away.
        </p>
      </header>

      <div className="create__layout">
        <form className="ticket-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="requesterName" className="field__label">
              Requester Name <span aria-hidden="true" className="field__required">*</span>
            </label>
            <input
              type="text"
              autoComplete="name"
              placeholder="e.g. Maria Lopez"
              maxLength={80}
              {...fieldProps('requesterName')}
            />
            {renderError('requesterName')}
          </div>

          <div className="field">
            <label htmlFor="title" className="field__label">
              Issue Title <span aria-hidden="true" className="field__required">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. VPN disconnects every few minutes"
              maxLength={120}
              {...fieldProps('title')}
            />
            {renderError('title')}
          </div>

          <div className="field">
            <label htmlFor="description" className="field__label">
              Detailed Description <span aria-hidden="true" className="field__required">*</span>
            </label>
            <textarea
              rows={5}
              placeholder="What happened, when it started, and what you have already tried."
              maxLength={2000}
              {...fieldProps('description')}
            />
            {renderError('description')}
          </div>

          <div className="ticket-form__row">
            <div className="field">
              <label htmlFor="priority" className="field__label">
                Priority <span aria-hidden="true" className="field__required">*</span>
              </label>
              <select {...fieldProps('priority')}>
                <option value="" disabled>
                  Select a priority…
                </option>
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
              {renderError('priority')}
            </div>

            <div className="field">
              <label htmlFor="category" className="field__label">
                Category <span aria-hidden="true" className="field__required">*</span>
              </label>
              <select {...fieldProps('category')}>
                <option value="" disabled>
                  Select a category…
                </option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {renderError('category')}
            </div>
          </div>

          <div className="ticket-form__footer">
            <p className="ticket-form__status" aria-live="polite">
              {isValid
                ? 'All set. Your ticket is ready to submit.'
                : `Complete ${missingCount} more required ${missingCount === 1 ? 'field' : 'fields'} to submit.`}
            </p>
            <div className="ticket-form__actions">
              <button type="button" className="btn btn--secondary" onClick={handleReset}>
                Clear
              </button>
              <button type="submit" className="btn btn--primary" disabled={!isValid}>
                <Icon name="plus" size={18} />
                Submit Ticket
              </button>
            </div>
          </div>
        </form>

        <aside className="create__aside" aria-labelledby="priority-guide-title">
          <h2 id="priority-guide-title" className="create__aside-title">
            Priority guide
          </h2>
          <ul className="priority-guide">
            {PRIORITIES.map((priority) => (
              <li key={priority} className="priority-guide__item">
                <PriorityBadge priority={priority} />
                <span>{PRIORITY_HINTS[priority]}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn--secondary create__aside-link"
            onClick={() => onNavigate('dashboard')}
          >
            <Icon name="dashboard" size={18} />
            View submitted tickets
          </button>
        </aside>
      </div>
    </section>
  )
}

export default CreateTicket
