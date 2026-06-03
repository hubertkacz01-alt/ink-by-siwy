import React from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Stats } from './components/Stats'
import { Gallery } from './components/Gallery'
import { BookingSteps } from './components/BookingSteps'
import { WhySiwy } from './components/WhySiwy'
import { StyleSection } from './components/StyleSection'
import { Reviews } from './components/Reviews'
import { FAQ } from './components/FAQ'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="bg-ink-bg text-ink-text min-h-screen font-body">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Gallery />
        <BookingSteps />
        <WhySiwy />
        <StyleSection />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
