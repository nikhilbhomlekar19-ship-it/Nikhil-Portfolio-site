import Flow from './Flow'
import { asset } from '../lib/asset'
import type { FlowStep } from '../types'

const approach: FlowStep[] = [
  { label: 'Clean and validate', detail: 'Check data quality before any analysis' },
  { label: 'Model', detail: 'Shape tables and metrics with SQL and dbt' },
  { label: 'Analyze', detail: 'Python, statistics and anomaly detection' },
  { label: 'Report', detail: 'KPIs and dashboards in Power BI' },
]

const tools = ['SQL', 'Python', 'Power BI', 'Data Analytics']

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title">Turning Data Into Clearer Business Decisions.</h1>
          <p className="lede">
            I’m Nikhil Bhomlekar, an early-career data analyst and business intelligence practitioner working with SQL,
            Python, Power BI, and data modeling to transform raw data into useful analysis and reporting.
          </p>
          <p className="hero__proof">
            Two of my projects run as live applications you can open. <a href="#projects">See the projects</a>.
          </p>
          <div className="actions">
            <a className="btn btn--primary" href="#projects">
              View Projects
            </a>
            <a className="btn" href={asset('resume/Nikhil-Bhomlekar-Resume.pdf')} download="Nikhil-Bhomlekar-Resume.pdf">
              Download Resume
            </a>
            <a className="btn btn--quiet" href="#contact">
              Contact Me
            </a>
          </div>
          <ul className="chips" aria-label="Core tools">
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <figure className="hero__figure">
          <figcaption>How I approach a data question</figcaption>
          <Flow steps={approach} variant="vertical" label="How I approach a data question" />
        </figure>
      </div>
    </section>
  )
}
