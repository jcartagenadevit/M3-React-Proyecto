import { useRef, useState } from 'react'
import type { Page, Ticket, TicketInput } from './types/ticket'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Services from './pages/Services'
import Industries from './pages/Industries'
import Certifications from './pages/Certifications'
import CreateTicket from './pages/CreateTicket'
import AiDiagnosticPanel from './components/AiDiagnosticPanel'
import Dashboard from './pages/Dashboard'

function App() {
  const [page, setPage] = useState<Page>('landing')
  // Tickets live in React state only: no localStorage, cleared on reload.
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [lastCreatedId, setLastCreatedId] = useState<string | null>(null)
  const mainRef = useRef<HTMLElement>(null)

  function navigate(next: Page) {
    if (next !== 'dashboard') {
      setLastCreatedId(null)
    }
    setPage(next)
    window.scrollTo({ top: 0 })
    // Move focus to the new page content so keyboard and screen-reader users land there.
    mainRef.current?.focus({ preventScroll: true })
  }

  function handleCreate(input: TicketInput) {
    const ticket: Ticket = {
      ...input,
      id: crypto.randomUUID(),
      number: tickets.length + 1,
      status: 'Open',
      createdAt: new Date().toISOString(),
    }
    setTickets((prev) => [...prev, ticket])
    setLastCreatedId(ticket.id)
    setPage('dashboard')
    window.scrollTo({ top: 0 })
    mainRef.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header currentPage={page} ticketCount={tickets.length} onNavigate={navigate} />
      <main id="main" ref={mainRef} tabIndex={-1} className="main">
        {page === 'landing' && <Landing onNavigate={navigate} />}
        {page === 'services' && <Services onNavigate={navigate} />}
        {page === 'industries' && <Industries />}
        {page === 'certifications' && <Certifications />}
        {page === 'create' && (<> <CreateTicket onCreate={handleCreate} onNavigate={navigate} /> <AiDiagnosticPanel /> </>)}
        {page === 'dashboard' && (
          <Dashboard
            tickets={tickets}
            lastCreatedId={lastCreatedId}
            onDismissNotice={() => setLastCreatedId(null)}
            onNavigate={navigate}
          />
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
