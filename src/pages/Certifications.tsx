import { TECHNICIANS } from '../data/content'
import PageHero from '../components/PageHero'
import './Certifications.css'

function Certifications() {
  return (
    <>
      <PageHero
        id="certifications-hero-title"
        badge="Certified Team"
        badgeIcon="check"
        title="Certified Technicians by Specialty"
        lead="Every service we offer is backed by official industry certifications."
      />

      <section className="team" aria-labelledby="team-title">
        <div className="container">
          <h2 id="team-title" className="section-title">
            Our Technical Team
          </h2>
          <ul className="team__grid">
            {TECHNICIANS.map((tech) => (
              <li key={tech.name} className="tech-card">
                <span className="tech-card__avatar" aria-hidden="true">
                  {tech.initials}
                </span>
                <h3 className="tech-card__name">{tech.name}</h3>
                <p className="tech-card__role">{tech.role}</p>
                <p className="tech-card__text">{tech.description}</p>
                <ul className="tech-card__certs" aria-label={`Certifications of ${tech.name}`}>
                  {tech.certifications.map((cert) => (
                    <li key={cert} className="badge badge--category tech-card__cert">
                      {cert}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default Certifications
