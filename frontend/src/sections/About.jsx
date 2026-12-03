import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icons.jsx'
import { profile } from '../data/portfolioData.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading title="About Me" />
        <div className="card glass about-card">
          <p>{profile.about}</p>
          <p className="meta-line"><Icon name="pin" size={18} /> {profile.location}</p>
        </div>
      </div>
    </section>
  )
}
