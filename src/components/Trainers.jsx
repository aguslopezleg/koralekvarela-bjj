import React from 'react'
import { motion } from 'framer-motion'
import { trainersData } from '../data/mockData'

const Trainers = () => {
  return (
    <section id="trainers" className="py-20 sm:py-32 bg-gradient-to-b from-bjj-black to-bjj-black/95 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,.05) 50px, rgba(255,255,255,.05) 51px)`
      }}></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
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
                Instructor Principal
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl mb-6">
              Tu <span className="text-bjj-red">maestro</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Entrenamiento personalizado con un instructor dedicado, 
              enfocado en tu desarrollo técnico y personal.
            </p>
          </motion.div>

          {/* Trainer card - centered */}
          <div className="flex justify-center">
            {trainersData.map((trainer, index) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group max-w-md w-full"
              >
                {/* Card wrapper */}
                <div className="relative overflow-hidden">
                  {/* Red border on hover */}
                  <div className="absolute -inset-1 bg-gradient-to-b from-bjj-red to-red-800 opacity-75 blur"></div>
                  
                  <div className="relative bg-bjj-black border-2 border-bjj-red transition-all duration-300">
                    {/* Image container */}
                    <div className="relative overflow-hidden aspect-square">
                      <img
                        src={trainer.image}
                        alt={trainer.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                      />
                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-bjj-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Info */}
                    <div className="p-8 text-center bg-gradient-to-b from-transparent to-bjj-black/50">
                      <h3 className="font-bebas text-4xl mb-3 text-white">
                        {trainer.name}
                      </h3>
                      <div className="space-y-3">
                        <p className="text-bjj-red font-bold text-lg">
                          {trainer.belt}
                        </p>
                        <p className="text-gray-300 text-base">
                          {trainer.experience}
                        </p>
                      </div>

                      {/* Decorative line */}
                      <div className="mt-6 h-1 bg-bjj-red w-full"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 text-center"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 sm:p-12 max-w-4xl mx-auto">
              <h3 className="font-bebas text-3xl sm:text-4xl mb-4">
                ¿Quieres entrenar con nosotros?
              </h3>
              <p className="text-gray-300 mb-6">
                Entrenamiento personalizado con atención directa del instructor.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-bjj-red text-white px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-red-700 transition-colors duration-300 w-full sm:w-auto text-center"
                >
                  Reserva tu clase
                </motion.a>
                <motion.a
                  href="#schedule"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border border-white text-white px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-bjj-black transition-all duration-300 w-full sm:w-auto text-center"
                >
                  Ver horarios
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Trainers
