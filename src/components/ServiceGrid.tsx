import type { Service } from '../data/content'
import Icon from './Icon'
import './ServiceGrid.css'

interface ServiceGridProps {
  services: readonly Service[]
}

/** Card grid for the Level 2 service catalog (used by Home and Services). */
function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <ul className="services__grid">
      {services.map((service) => (
        <li key={service.title} className="service-card">
          <span className="service-card__icon">
            <Icon name={service.icon} size={24} />
          </span>
          <h3 className="service-card__title">{service.title}</h3>
          <p className="service-card__text">{service.description}</p>
        </li>
      ))}
    </ul>
  )
}

export default ServiceGrid
