import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />

      {/* Hero already animates its own contents (typing code block) */}
      <Hero />

      <Reveal direction="up">
        <Projects />
      </Reveal>

      <Reveal direction="up">
        <Skills />
      </Reveal>

      <Reveal direction="up">
        <Contact />
      </Reveal>

      <Footer />
    </main>
  )
}
