import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  const scrollToContact = (e) => {
    e.preventDefault()
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-bjj-black via-bjj-black/95 to-bjj-black z-0"></div>
      
      {/* Pattern background */}
      <div className="absolute inset-0 opacity-5 z-0" style={{
        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)`
      }}></div>

      {/* Red accent elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute top-1/4 right-10 w-96 h-96 bg-bjj-red rounded-full blur-[120px]"
      ></motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="absolute bottom-1/4 left-10 w-96 h-96 bg-bjj-red rounded-full blur-[120px]"
      ></motion.div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6"
          >
            <div className="border border-bjj-red px-6 py-2 inline-block">
              <span className="text-bjj-red text-sm font-bold uppercase tracking-widest">
                Brazilian Jiu-Jitsu
              </span>
            </div>
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6"
          >
            Domina el combate.
            <br />
            <span className="text-bjj-red">Domina tu mente.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-light"
          >
            Academia profesional de Jiu-Jitsu Brasileño en el corazón de la ciudad.
            Entrena con los mejores.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.a
              href="#contact"
              onClick={scrollToContact}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-bjj-red text-white px-10 py-5 font-bold text-base sm:text-lg uppercase tracking-wider hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-bjj-red/50"
            >
              Reserva tu clase gratis
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto"
          >
            <div className="border-l-2 border-bjj-red pl-6 text-left">
              <div className="font-bebas text-4xl sm:text-5xl text-bjj-red">15+</div>
              <div className="text-sm sm:text-base text-gray-400 uppercase tracking-wide">Años</div>
            </div>
            <div className="border-l-2 border-bjj-red pl-6 text-left">
              <div className="font-bebas text-4xl sm:text-5xl text-bjj-red">50+</div>
              <div className="text-sm sm:text-base text-gray-400 uppercase tracking-wide">Alumnos</div>
            </div>
            <div className="border-l-2 border-bjj-red pl-6 text-left">
              <div className="font-bebas text-4xl sm:text-5xl text-bjj-red">4</div>
              <div className="text-sm sm:text-base text-gray-400 uppercase tracking-wide">Clases/Semana</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
