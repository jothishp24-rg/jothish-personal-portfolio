import { profile } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {profile.name} · Built with React, Spring Boot and PostgreSQL</p>
      </div>
    </footer>
  )
}
