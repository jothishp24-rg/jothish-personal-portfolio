import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icons.jsx'
import { education } from '../data/portfolioData.js'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading title="Education" />
        <article className="card glass hoverable timeline-item">
          <div className="card-icon"><Icon name="cap" size={22} /></div>
          <div>
            <h3>{education.degree}</h3>
            <p className="area">{education.institution}</p>
            <p>{education.year} · {education.location}</p>
          </div>
        </article>
      </div>
    </section>
  )
}
