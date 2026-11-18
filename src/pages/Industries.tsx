import { INDUSTRIES } from '../data/content'
import PageHero from '../components/PageHero'
import './Industries.css'

function Industries() {
  return (
    <>
      <PageHero
        id="industries-hero-title"
        badge={`${INDUSTRIES.length} Industries Served`}
        title="Industries We Serve"
        lead="We adapt our Level 2 support processes to the specific requirements of each sector."
      />

      <section className="industries" aria-labelledby="industries-title">
        <div className="container">
          <h2 id="industries-title" className="section-title">
            Sectors with Specialized Support
          </h2>
          <ul className="industries__grid">
            {INDUSTRIES.map((industry) => (
              <li key={industry.title} className="industry-card">
                <h3 className="industry-card__title">{industry.title}</h3>
                <p className="industry-card__text">{industry.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default Industries
