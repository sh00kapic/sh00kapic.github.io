import { useEffect } from 'react'
import About from './components/About'
import Experience from './components/Experience'
import FeaturedWork from './components/FeaturedWork'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Writeups from './components/Writeups'
import { useContent } from './components/useContent'

export default function App() {
  const { ui, profile } = useContent()
  useEffect(() => {
    document.title = profile.name + ' — ' + profile.role
  }, [profile])
  useEffect(() => {
    function followAnchor() {
      const id = window.location.hash.slice(1)
      if (!id || id.startsWith('writeup-')) return
      const target = document.getElementById(id)
      if (target instanceof HTMLDetailsElement) target.open = true
      if (target && target.getBoundingClientRect().top > window.innerHeight) target.scrollIntoView()
    }
    followAnchor()
    window.addEventListener('hashchange', followAnchor)
    return () => window.removeEventListener('hashchange', followAnchor)
  }, [])
  return <>
    <a className="skip-link" href="#work">{ui.skipToWork}</a>
    <Nav />
    <main className="shell">
      <Hero />
      <FeaturedWork />
      <Experience />
      <About />
      <Writeups />
    </main>
    <Footer />
  </>
}
