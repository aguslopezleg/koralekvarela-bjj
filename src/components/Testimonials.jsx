import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonialsData } from '../data/mockData'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length)
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
  }

  return (
    <section className="py-20 sm:py-32 bg-bjj-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-bjj-red/5 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block border-l-4 border-bjj-red pl-4 mb-6">
              <span className="text-bjj-red text-sm font-bold uppercase tracking-widest">
                Testimonios
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl mb-6">
              Lo que dicen nuestros <span className="text-bjj-red">alumnos</span>
            </h2>
          </motion.div>

          {/* Carousel */}
          <div className="relative">
            {/* Main card */}
            <div className="relative min-h-[400px] sm:min-h-[350px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="w-full"
                >
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 sm:p-12">
                    {/* Quote icon */}
                    <div className="text-bjj-red text-6xl font-serif mb-6 leading-none">"</div>

                    {/* Testimonial text */}
                    <p className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-8 min-h-[120px]">
                      {testimonialsData[currentIndex].text}
                    </p>

                    {/* Author info */}
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-bjj-red/20 border-2 border-bjj-red rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bebas text-2xl text-bjj-red">
                          {testimonialsData[currentIndex].name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg">
                          {testimonialsData[currentIndex].name}
                        </h4>
                        <p className="text-bjj-red text-sm">
                          {testimonialsData[currentIndex].belt}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 w-12 h-12 border-2 border-white hover:border-bjj-red hover:bg-bjj-red transition-all duration-300 flex items-center justify-center group"
              aria-label="Anterior"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 w-12 h-12 border-2 border-white hover:border-bjj-red hover:bg-bjj-red transition-all duration-300 flex items-center justify-center group"
              aria-label="Siguiente"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots navigation */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonialsData.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-bjj-red w-8'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Ir a testimonio ${index + 1}`}
              />
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16"
          >
            <div className="text-center border border-white/10 p-6 hover:border-bjj-red transition-all duration-300">
              <div className="font-bebas text-4xl text-bjj-red mb-2">98%</div>
              <div className="text-gray-400 text-sm uppercase tracking-wide">
                Satisfacción
              </div>
            </div>
            <div className="text-center border border-white/10 p-6 hover:border-bjj-red transition-all duration-300">
              <div className="font-bebas text-4xl text-bjj-red mb-2">200+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wide">
                Alumnos activos
              </div>
            </div>
            <div className="text-center border border-white/10 p-6 hover:border-bjj-red transition-all duration-300">
              <div className="font-bebas text-4xl text-bjj-red mb-2">50+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wide">
                Cinturones negros formados
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
