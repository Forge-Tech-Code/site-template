import { useEffect } from 'react'
import { LangProvider } from './i18n'
import Seo from './components/Seo'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Contact from './sections/Contact'

/**
 * The whole page. Two backgrounds alternate: `ground` and `band`.
 *
 * `lang` comes from the ROUTE, not from state: src/routes.jsx mounts this
 * once per language and vite-react-ssg prerenders each to its own HTML file.
 */
export default function App({ lang }) {
  useEffect(() => {
    // Enables the scroll-reveal styles only once JS is running, so the
    // prerendered page is never left invisible.
    document.documentElement.classList.add('reveal-ready')
  }, [])

  return (
    <LangProvider lang={lang}>
      <Seo />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  )
}
