import { useState } from 'react'
import Avatar from '../components/Avatar.jsx'
import Icon from '../components/Icons.jsx'
import { profile } from '../data/portfolioData.js'

export default function Home() {
  const [notice, setNotice] = useState('')

  // Downloads the resume if a real file is configured; otherwise shows a clear notice.
  const handleResume = () => {
    if (profile.resumeUrl) {
      const link = document.createElement('a')
      link.href = profile.resumeUrl
      link.download = 'Jothish_P_Resume.pdf'
      link.click()
      setNotice('')
    } else {
      setNotice('Placeholder: resume not added yet. Add resume.pdf to frontend/public and set resumeUrl in portfolioData.js.')
    }
  }

  return (
    <section id="home" className="section hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-greeting">Hi, I'm Jothish P.</p>
          <h1>Java Full Stack Developer <span className="hero-divider">|</span> Computer Science Student</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="button-row">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
            <button type="button" className="btn btn-ghost" onClick={handleResume}>
              <Icon name="download" size={18} /> Download Resume
              <span className="tag-placeholder">Placeholder</span>
            </button>
          </div>
          {notice && <p className="notice" role="status">{notice}</p>}
        </div>
        <div className="hero-visual">
          <Avatar size="large" />
        </div>
      </div>
    </section>
  )
}
