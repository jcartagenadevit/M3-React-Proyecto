import type { Page } from '../types/ticket'
import { SERVICES } from '../data/content'
import Icon from '../components/Icon'
import ServiceGrid from '../components/ServiceGrid'
import './Landing.css'

interface LandingProps {
  onNavigate: (page: Page) => void
}

const STEPS = [
  {
    title: 'Report the issue',
    description: 'Describe the incident, set its priority and pick a category.',
  },
  {
    title: 'Triage by Level 2',
    description: 'A specialist reviews the ticket and books a technician.',
  },
  {
    title: 'Track to resolution',
    description: 'Follow every open ticket from a single dashboard.',
  },
]

function Landing({ onNavigate }: LandingProps) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <span className="hero__badge">
            <Icon name="shield" size={16} />
            Level 2 IT Support
          </span>
          <h1 id="hero-title" className="hero__title">
            Specialized IT Support and Maintenance
          </h1>
          <p className="hero__lead">
            Level 2 incident resolution, endpoint administration, and infrastructure
            diagnostics. Report an issue in under a minute and track it until it is fixed.
          </p>
          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => onNavigate('create')}
            >
              Report an Issue
              <Icon name="arrow-right" size={18} />
            </button>
            <button
              type="button"
              className="btn btn--ghost-light btn--lg"
              onClick={() => onNavigate('dashboard')}
            >
              <Icon name="dashboard" size={18} />
              View Dashboard
            </button>
          </div>
          <ul className="hero__highlights" aria-label="Highlights">
            <li>
              <Icon name="check" size={16} /> Four priority levels
            </li>
            <li>
              <Icon name="check" size={16} /> Hardware, software, network and access
            </li>
            <li>
              <Icon name="check" size={16} /> Real-time ticket dashboard
            </li>
          </ul>
        </div>
      </section>

      <section className="services" aria-labelledby="services-title">
        <div className="container">
          <span className="section-eyebrow">What we cover</span>
          <h2 id="services-title" className="section-title">
            Service Catalog
          </h2>
          <p className="section-lead">
            Our Level 2 team handles the incidents that first-line support cannot close.
          </p>
          <ServiceGrid services={SERVICES} />
        </div>
      </section>

      <section className="steps" aria-labelledby="steps-title">
        <div className="container">
          <span className="section-eyebrow">How it works</span>
          <h2 id="steps-title" className="section-title">
            From report to resolution
          </h2>
          <ol className="steps__list">
            {STEPS.map((step, index) => (
              <li key={step.title} className="step">
                <span className="step__number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__text">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="cta-band">
            <div>
              <h2 className="cta-band__title">Something not working?</h2>
              <p className="cta-band__text">Open a ticket and our Level 2 team will take it from there.</p>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => onNavigate('create')}
            >
              <Icon name="plus" size={18} />
              Create a Ticket
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Landing
