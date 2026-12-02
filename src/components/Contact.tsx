import SectionHeading from './SectionHeading'
import { links } from '../data/links'

export default function Contact() {
  const { email, linkedin, github } = links.profiles
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container prose-grid">
        <SectionHeading id="contact-title" title="Contact" />
        <div className="prose">
          <p>
            I’m looking for entry-level data analytics and business intelligence roles. If you’re hiring, or want to
            talk through any of the projects above, I’d be glad to hear from you.
          </p>
          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/nikhil-bhomlekar
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            {github && (
              <li>
                <span>GitHub</span>
                <a href={github} target="_blank" rel="noopener noreferrer">
                  {github.replace('https://', '')}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            <li>
              <span>Location</span>
              Pune, Maharashtra, India
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
