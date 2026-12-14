import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiMaximize2, FiX } from 'react-icons/fi'
import { Section } from './Profile'
import projects from '../projects'

function Stack({ items }) {
  return (
    <ul className="stack">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function Projects() {
  const [index, setIndex] = useState(0)
  const dialog = useRef(null)
  const project = projects[index]

  function step(delta) {
    setIndex((current) => (current + delta + projects.length) % projects.length)
    dialog.current.scrollTop = 0
  }

  return (
    <Section id="projects" title="MY PROJECTS" number="4">
      <div className="gallery">
        {projects.map(({ projectTitle, projectImg, projectLang }, i) => (
          <article key={projectTitle} data-reveal>
            <button
              className="preview"
              aria-label={'View ' + projectTitle}
              aria-haspopup="dialog"
              onClick={() => {
                setIndex(i)
                dialog.current.showModal()
                dialog.current.scrollTop = 0
              }}
            >
              <span className="frame">
                <img src={projectImg} loading="lazy" alt="" />
              </span>
              <span className="project-name">
                {projectTitle} <FiMaximize2 />
              </span>
            </button>
            <Stack items={projectLang} />
          </article>
        ))}
      </div>
      <dialog
        className="project"
        aria-labelledby="project-title"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <article>
          <div className="dialog-tools">
            <button className="icon" aria-label="Previous project" onClick={() => step(-1)}>
              <FiArrowLeft />
            </button>
            <span>
              {index + 1} / {projects.length}
            </span>
            <button className="icon" aria-label="Next project" onClick={() => step(1)}>
              <FiArrowRight />
            </button>
            <button className="icon" aria-label="Close project" onClick={() => dialog.current.close()}>
              <FiX />
            </button>
          </div>
          <div key={index} aria-live="polite">
            <img className="detail" src={project.projectImg} alt={project.projectTitle} />
            <h3 id="project-title">{project.projectTitle}</h3>
            <p>{project.projectDcrp}</p>
            <Stack items={project.projectLang} />
            {project.projectUrl && (
              <a className="btn primary" target="_blank" rel="noreferrer" href={project.projectUrl}>
                Visit Project <FiArrowUpRight />
              </a>
            )}
          </div>
        </article>
      </dialog>
    </Section>
  )
}
