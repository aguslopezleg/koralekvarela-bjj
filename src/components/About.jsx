import React from 'react'
import { motion } from 'framer-motion'
import { valuesData } from '../data/mockData'

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-32 bg-bjj-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full border-l border-white/5"></div>
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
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
                Sobre nosotros
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl mb-6">
              Academia <span className="text-bjj-red">Koralek Varela</span>
            </h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Dirigida por el maestro Patricio Varela, faixa preta 2º grau, nuestra academia 
                es un referente en la enseñanza del Jiu-Jitsu Brasileño. Con más de 15 años de 
                experiencia, formamos campeones dentro y fuera del tatami.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Creemos que el BJJ es más que un arte marcial: es un estilo de vida que 
                transforma cuerpo, mente y espíritu. Cada alumno es parte de nuestra familia.
              </p>
            </div>
          </motion.div>

          {/* Values cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valuesData.map((value, index) => (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 group hover:border-bjj-red transition-all duration-300"
              >
                {/* Icon */}
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>

                {/* Title */}
                <h3 className="font-bebas text-3xl mb-4 text-bjj-red group-hover:text-white transition-colors duration-300">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {value.description}
                </p>

                {/* Decorative line */}
                <div className="mt-6 w-0 h-1 bg-bjj-red group-hover:w-full transition-all duration-500"></div>
              </motion.div>
            ))}
          </div>

          {/* Additional info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 text-center"
          >
            <div className="bg-bjj-red/10 border border-bjj-red p-8 sm:p-12 max-w-4xl mx-auto">
              <h3 className="font-bebas text-3xl sm:text-4xl mb-4">
                Únete a la familia <span className="text-bjj-red">Koralek Varela</span>
              </h3>
              <p className="text-gray-300 text-lg mb-6">
                No importa tu edad, género o nivel físico. Aquí todos son bienvenidos.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-bjj-red"></div>
                  <span>Clases para todos los niveles</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-bjj-red"></div>
                  <span>Equipamiento incluido</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-bjj-red"></div>
                  <span>Primera clase gratis</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
