import Hero       from '../components/Hero'
import Highlights  from '../components/Highlights'
import Projects    from '../components/Projects'
import Skills      from '../components/Skills'
import WhatIBring  from '../components/WhatIBring'
import About       from '../components/About'
import Contact     from '../components/Contact'
import Footer      from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <Projects />
      <Skills />
      <WhatIBring />
      <About />
      <Contact />
      <Footer />
    </>
  )
}
