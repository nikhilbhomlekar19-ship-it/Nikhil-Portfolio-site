import SectionHeading from './SectionHeading'
import { asset } from '../lib/asset'

const RESUME = 'resume/Nikhil-Bhomlekar-Resume.pdf'

export default function Resume() {
  return (
    <section id="resume" className="section section--tint" aria-labelledby="resume-title">
      <div className="container resume">
        <div>
          <SectionHeading
            id="resume-title"
            title="Resume"
            intro="One page covering projects, skills, internship, education and certifications."
          />
          <div className="actions">
            <a className="btn btn--primary" href={asset(RESUME)} target="_blank" rel="noopener noreferrer">
              View Resume
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
            <a className="btn" href={asset(RESUME)} download="Nikhil-Bhomlekar-Resume.pdf">
              Download Resume
            </a>
          </div>
          <dl className="resume__summary">
            <div>
              <dt>Education</dt>
              <dd>B.E. Computer Engineering, SPPU, 2026. CGPA 6.95/10.</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>Data Analytics Intern, Nexvia Technologies (Online), 20 Oct 2026 – 20 Nov 2026.</dd>
            </div>
            <div>
              <dt>Skills</dt>
              <dd>SQL, Python, Power BI, DAX, Power Query, Pandas, dbt, FastAPI, Streamlit.</dd>
            </div>
          </dl>
        </div>
        <img
          className="resume__preview"
          src={asset('resume/resume-preview.webp')}
          alt="Preview of Nikhil Bhomlekar’s one-page resume"
          width={900}
          height={1273}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  )
}
