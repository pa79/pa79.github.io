import Navbar from './components/Navbar'
import Hero from './components/Hero'
import News from './components/News'
import Hire from './components/Hire'
import About from './components/About'
import Story from './components/Story'
import Research from './components/Research'
import Projects from './components/Projects'
import CVSection from './components/CVSection'
import Teaching from './components/Teaching'
import Awards from './components/Awards'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Page sections in order. To hide a section, delete its line below.
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <News />
        <Hire />
        <About />
        <Story />
        <Research />
        <Projects />
        <CVSection />
        <Teaching />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
