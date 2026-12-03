import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icons.jsx'
import { internships } from '../data/portfolioData.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading title="Internship Experience" />
        <div className="timeline">
          {internships.map((item) => (
            <article key={item.organization} className="card glass hoverable timeline-item">
              <div className="card-icon"><Icon name="briefcase" size={22} /></div>
              <div>
                <h3>{item.organization}</h3>
                <p className="area">{item.area}</p>
                <dl className="detail-list">
                  {item.details.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
