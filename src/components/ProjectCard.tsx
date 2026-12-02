import { useId, useState } from 'react'
import Flow from './Flow'
import type { Project } from '../types'

const statusClass: Record<Project['status'], string> = {
  Completed: 'status status--done',
  'In Progress': 'status status--progress',
  'Documentation Available': 'status status--info',
  'Demo Available': 'status status--info',
}

function ExternalIcon() {
  return (
    <svg className="btn__icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M6 3h7v7M13 3 5 11M3 6v7h7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  const uid = useId()
  const panelId = `${uid}-case`
  const titleId = `${uid}-title`
  const { caseStudy } = project
  const hasPrimary = project.links.some((l) => l.primary)

  return (
    <article className={project.featured ? 'project project--featured' : 'project'} aria-labelledby={titleId}>
      <div className="project__main">
        <div className="project__status-row">
          <p className={statusClass[project.status]}>{project.status}</p>
          {project.label && <p className="status status--label">{project.label}</p>}
        </div>
        <h3 id={titleId}>{project.name}</h3>
        <p className="project__summary">{project.summary}</p>

        <div className="actions actions--tight project__actions">
          {project.links.map((l) => (
            <a
              key={l.label}
              className={l.primary ? 'btn btn--primary' : 'btn'}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.label}
              <ExternalIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
          <button
            type="button"
            className={hasPrimary ? 'btn' : 'btn btn--primary'}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Hide Case Study' : 'View Case Study'}
          </button>
        </div>
        {project.demoNote && hasPrimary && <p className="project__demo-note">{project.demoNote}</p>}

        <p className="project__note">{project.note}</p>

        <h4>{project.highlightsTitle}</h4>
        <ul className="project__list">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <h4>Question it addresses</h4>
        <p>{project.question}</p>

        <ul className="chips chips--small" aria-label={`Technologies for ${project.name}`}>
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <aside className="project__aside" aria-label={`${caseStudy.flowLabel} for ${project.name}`}>
        <p className="project__aside-title">{caseStudy.flowLabel}</p>
        <Flow steps={caseStudy.flow} variant="vertical" label={`${caseStudy.flowLabel}: ${project.name}`} />
      </aside>

      <div id={panelId} className="project__case" hidden={!open}>
        <div className="project__case-cols">
          <div>
            <h4>Validation</h4>
            <ul className="project__list">
              {caseStudy.validation.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Limitations</h4>
            <ul className="project__list">
              {caseStudy.limitations.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}
