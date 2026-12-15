import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const marqueeItems = [
  'GAG Portfolio',
  'Frontend Developer',
  'Bold Design',
  'Clean Code',
  'Web Experiences',
  'Creative Builds',
  'Impactful Work',
]

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#080808] text-[#f5f2eb]">
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Marquee items={marqueeItems} />
        <About />
        <Skills />
        <Marquee
          items={['React', 'JavaScript', 'UI/UX', 'Performance', 'Cloudflare', 'Creative Dev', 'Ship It']}
          reverse
        />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
