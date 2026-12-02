import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'
import { projects } from '../data/projects'

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          title="Projects"
          intro="Two of these projects are deployed as live applications you can open. Each card says what was built, what data it used, and what it does not claim. Buttons appear only where a working destination exists."
        />
        <div className="project-group" role="group" aria-labelledby="featured-label">
          <p className="group-title" id="featured-label">
            Featured projects
          </p>
          <div className="stack">
            {featured.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
        {others.length > 0 && (
          <div className="project-group" role="group" aria-labelledby="additional-label">
            <p className="group-title" id="additional-label">
              {others.length === 1 ? 'Additional project' : 'Additional projects'}
            </p>
            <div className="stack">
              {others.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
