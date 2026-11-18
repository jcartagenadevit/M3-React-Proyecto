import type { ReactNode } from 'react'
import type { IconName } from './Icon'
import Icon from './Icon'
import './PageHero.css'

interface PageHeroProps {
  id: string
  badge: string
  badgeIcon?: IconName
  title: string
  lead: string
  children?: ReactNode
}

/** Navy hero band for inner pages: badge, h1, lead line and optional actions. */
function PageHero({ id, badge, badgeIcon = 'shield', title, lead, children }: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby={id}>
      <div className="container page-hero__inner">
        <span className="page-hero__badge">
          <Icon name={badgeIcon} size={16} />
          {badge}
        </span>
        <h1 id={id} className="page-hero__title">
          {title}
        </h1>
        <p className="page-hero__lead">{lead}</p>
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
    </section>
  )
}

export default PageHero
