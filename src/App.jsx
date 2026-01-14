import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Classes from './components/Classes'
import Schedule from './components/Schedule'
import Trainers from './components/Trainers'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bjj-black">
      <Header />
      <main>
        <Hero />
        <About />
        <Classes />
        <Schedule />
        <Trainers />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
