import React, { useEffect, useRef } from 'react'
import './ProjectDetail.css'
import Footer from '../Footer/Footer'
import { rippleEffect } from '../../helpers/animations'
import { backToProjects } from '../../helpers/navigation'
import { skillMap } from '../../data/project'

import { FaArrowLeft } from 'react-icons/fa6'
import { IoLockClosedOutline } from 'react-icons/io5'

const demoLabels = {
  sitio: 'Ver sitio',
  video: 'Ver video',
  app: 'Descargar app',
}

function ProjectDetail({ project }) {
  const headingRef = useRef()

  useEffect(() => {
    if (window.history.state?.inApp) headingRef.current.focus({ preventScroll: true })
  }, [project])

  return (
    <>
      <header className='detail__bar'>
        <div className='container'>
          <a className='detail__back ripple' href={`${import.meta.env.BASE_URL}#project`} onClick={(e) => {rippleEffect(e); backToProjects(e);}}>
            <FaArrowLeft aria-hidden='true' /> Proyectos
          </a>
        </div>
      </header>
      <main className='detail'>
        <section className='detail__hero'>
          <div className='container detail__hero__content'>
            <figure className='detail__cover'>
              <img src={project.img} alt={project.imgAlt} />
            </figure>
            <div>
              <h1 ref={headingRef} tabIndex={-1}>{project.name}</h1>
              <p className='detail__subtitle'>
                <span>{project.origin}</span> · <span>{project.period}</span>
              </p>
              <div className='detail__overview'>
                {project.overview.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <dl className='detail__facts'>
                <div>
                  <dt>Equipo</dt>
                  <dd>{project.team}</dd>
                </div>
                <div>
                  <dt>Rol</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Código</dt>
                  <dd>
                    {project.code
                      ? <a href={project.code} target='_blank' rel='noopener noreferrer'>Ver en GitHub</a>
                      : <><IoLockClosedOutline aria-hidden='true' />Privado</>}
                  </dd>
                </div>
              </dl>
              {project.demo && (
                <a className='btn ripple detail__demo' href={project.demo.url} target='_blank' rel='noopener noreferrer' onClick={(e) => rippleEffect(e)}>
                  {demoLabels[project.demo.type]}
                </a>
              )}
            </div>
          </div>
        </section>
        <div className='detail__body'>
          <section className='detail__block'>
            <h2>Lo que hice</h2>
            <Work items={project.work} />
          </section>
          {project.decisions && (
            <section className='detail__block'>
              <h2>Decisiones técnicas</h2>
              <ul className='detail__decisions'>
                {project.decisions.map(decision => (
                  <li key={decision.title}>
                    <h3>{decision.title}</h3>
                    <p>{decision.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className='detail__block'>
            <h2>Tecnologías</h2>
            <dl className='detail__stack'>
              {project.stack.map(group => (
                <div key={group.group}>
                  <dt>{group.group}</dt>
                  <dd>
                    {group.items.map(item => (
                      <span key={item}>
                        {skillMap[item] && <img src={skillMap[item].icon} alt='' />}
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

function Work({ items }) {
  const isTimeline = items.some(item => item.when)

  if (!isTimeline) {
    return (
      <ul className='detail__tasks'>
        {items.map(item => <li key={item.text}>{item.text}</li>)}
      </ul>
    )
  }

  return (
    <ol className='detail__stages'>
      {items.map(item => (
        <li key={item.when}>
          <small>{item.when}</small>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default ProjectDetail
