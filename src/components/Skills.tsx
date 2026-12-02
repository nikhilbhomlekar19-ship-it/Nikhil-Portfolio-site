import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="section section--tint" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          title="Technical skills"
          intro="Tools I have used in the projects and coursework listed on this site."
        />
        <dl className="skills">
          {skillGroups.map((group) => (
            <div className="skills__row" key={group.name}>
              <dt>{group.name}</dt>
              <dd>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
