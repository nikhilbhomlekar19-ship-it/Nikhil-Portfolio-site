import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container prose-grid">
        <SectionHeading id="about-title" title="About" />
        <div className="prose">
          <p>
            I’m a Computer Engineering graduate from Savitribai Phule Pune University (SPPU), class of 2026, based in
            Pune. My project work covers customer analytics, marketing attribution, transaction anomaly analysis and
            business intelligence reporting.
          </p>
          <p>
            I completed a one-month online Data Analytics internship at Nexvia Technologies, from 20 October 2026 to
            20 November 2026, where I submitted two projects: Customer 360 &amp; Marketing Attribution Platform and
            Enterprise BI Suite.
          </p>
          <p>
            I like analytical problem-solving, getting the data quality right before drawing conclusions, and making
            business information easier for other people to read. I’m early in my career, and the projects below show
            what I have built so far.
          </p>
        </div>
      </div>
    </section>
  )
}
