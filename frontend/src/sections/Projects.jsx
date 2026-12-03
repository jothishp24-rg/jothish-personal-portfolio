import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icons.jsx'
import { projects } from '../data/portfolioData.js'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading title="Projects" />
        <div className="grid grid-2">
          {projects.map((project) => (
            <article key={project.title} className="card glass hoverable project-card">
              <div className="project-top">
                <div className="card-icon"><Icon name="folder" size={22} /></div>
                <span className="badge">{project.badge}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <p className="contribution">{project.contribution}</p>
              {project.features.length > 0 && (
                <>
                  <h4>Features</h4>
                  <ul className="chips chips-small">
                    {project.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </>
              )}
              <h4>Technology</h4>
              <ul className="chips chips-accent">
                {project.tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
