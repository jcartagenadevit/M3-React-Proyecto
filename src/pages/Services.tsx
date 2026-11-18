import type { Page } from '../types/ticket'
import { SERVICES } from '../data/content'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import ServiceGrid from '../components/ServiceGrid'
import './Services.css'

interface ServicesProps {
  onNavigate: (page: Page) => void
}

function Services({ onNavigate }: ServicesProps) {
  return (
    <>
      <PageHero
        id="services-hero-title"
        badge="Level 2 IT Support"
        title="Service Catalog"
        lead="Our Level 2 team handles the incidents that first-line support cannot close."
      >
        <button
          type="button"
          className="btn btn--primary btn--lg"
          onClick={() => onNavigate('create')}
        >
          Report an Issue
          <Icon name="arrow-right" size={18} />
        </button>
      </PageHero>

      <section className="services-page" aria-labelledby="services-page-title">
        <div className="container">
          <span className="section-eyebrow">What we cover</span>
          <h2 id="services-page-title" className="section-title">
            Our Services
          </h2>
          <ServiceGrid services={SERVICES} />

          <div className="services-page__cta">
            <div>
              <h2 className="services-page__cta-title">Need one of these services?</h2>
              <p className="services-page__cta-text">
                Report the issue and our Level 2 team will take it from there.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => onNavigate('create')}
            >
              <Icon name="plus" size={18} />
              Report an Issue
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
