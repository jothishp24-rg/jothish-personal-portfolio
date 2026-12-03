import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Home from '../sections/Home.jsx'
import About from '../sections/About.jsx'
import Skills from '../sections/Skills.jsx'
import Experience from '../sections/Experience.jsx'
import Projects from '../sections/Projects.jsx'
import Education from '../sections/Education.jsx'
import Contact from '../sections/Contact.jsx'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
