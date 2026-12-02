import Education from './Education'
import Experience from './Experience'
import SectionHeading from './SectionHeading'

export default function ExperienceSection() {
  return (
    <section id="experience" className="section section--tint" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading id="experience-title" title="Experience and education" />
        <div className="grid-2 grid-2--loose">
          <Experience />
          <Education />
        </div>
      </div>
    </section>
  )
}
