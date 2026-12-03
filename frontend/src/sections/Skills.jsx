import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icons.jsx'
import { skillGroups } from '../data/portfolioData.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading title="Skills" subtitle="Technologies I have worked with." />
        <div className="grid grid-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="card glass hoverable">
              <div className="card-icon"><Icon name={group.icon} size={22} /></div>
              <h3>{group.title}</h3>
              <ul className="chips">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
