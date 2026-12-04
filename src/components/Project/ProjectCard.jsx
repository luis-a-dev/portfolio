import React from 'react'
import './ProjectCard.css'
import { rippleEffect } from '../../helpers/animations'
import { navigate } from '../../helpers/navigation'

const MAX_VISIBLE_SKILLS = 5

export default function ProjectCard({title, slug, context, img, imgAlt, description, dev, revealDelay}) {
  // Si no caben todas, el último lugar lo ocupa el contador "+N"
  const visibleSkills = dev.length > MAX_VISIBLE_SKILLS ? dev.slice(0, MAX_VISIBLE_SKILLS - 1) : dev
  const hiddenSkills = dev.slice(visibleSkills.length)

  return (
    <article
      className={`project__card ${revealDelay !== undefined ? 'fade__in' : ''}`}
      style={revealDelay !== undefined ? {animationDelay: `${revealDelay}s`} : undefined}
    >
        <figure className='project__card__img'>
          <img src={img} alt={imgAlt} loading='lazy' />
        </figure>
        <div className="project__card__info">
          <h3>{title}</h3>
          <small className='project__card__context'>{context}</small>
          <p>{description}</p>
        </div>
        <div className='project__card__footer'>
          <ul className='project__card__icon'>
            {
              visibleSkills.map( (skill, index) => (
                <li key={skill.id} style={{ zIndex: visibleSkills.length - index }}>
                  <img src={skill.icon} alt={skill.name} title={skill.name} />
                </li>
              ))
            }
            {
              hiddenSkills.length > 0 && (
                <li title={hiddenSkills.map(skill => skill.name).join(', ')}>
                  <small>+{hiddenSkills.length}</small>
                </li>
              )
            }
          </ul>
          <a
            className='project__card__more ripple'
            href={`${import.meta.env.BASE_URL}?proyecto=${slug}`}
            aria-label={`Ver detalle de ${title}`}
            onClick={(e) => {rippleEffect(e); navigate(e);}}
          >
            Ver detalle
          </a>
        </div>
    </article>
  )
}
