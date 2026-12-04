import React, { useEffect, useRef, useSyncExternalStore } from 'react'
import Portfolio from './Portfolio'
import ProjectDetail from './components/ProjectDetail/ProjectDetail'
import { projects } from './data/project'
import { subscribeToUrl, restoreFocus } from './helpers/navigation'

const defaultTitle = document.title
const descriptionTag = document.querySelector('meta[name="description"]')
const defaultDescription = descriptionTag.content

const getSearch = () => window.location.search

function App() {
  const search = useSyncExternalStore(subscribeToUrl, getSearch)
  const slug = new URLSearchParams(search).get('proyecto')
  const project = projects.find(item => item.slug === slug)
  const previousProject = useRef(project)

  useEffect(() => {
    document.title = project ? `${project.name} · Luis Adrián` : defaultTitle
    descriptionTag.content = project ? project.description : defaultDescription

    if (previousProject.current && !project) restoreFocus()
    previousProject.current = project
  }, [project])

  return (
    <>
      <div hidden={Boolean(project)}>
        <Portfolio/>
      </div>
      {project && <ProjectDetail project={project}/>}
    </>
  )
}

export default App
