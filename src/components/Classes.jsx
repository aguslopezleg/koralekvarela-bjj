import React from 'react'
import { motion } from 'framer-motion'

const Classes = () => {
  return (
    <section id="classes" className="py-20 sm:py-32 bg-gradient-to-b from-bjj-black to-bjj-black/95 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255,255,255,.05) 50px, rgba(255,255,255,.05) 51px)`
      }}></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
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
                Nuestras clases
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl mb-6">
              Entrena a <span className="text-bjj-red">Tu ritmo</span>
            </h2>
          </motion.div>

          {/* Main class card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Red accent border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-bjj-red to-red-800 opacity-75 blur"></div>
            
            <div className="relative bg-bjj-black border border-bjj-red p-8 sm:p-12 md:p-16">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left content */}
                <div>
                  <h3 className="font-bebas text-4xl sm:text-5xl mb-6">
                    Clases para <span className="text-bjj-red">todos los niveles</span>
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    En Koralek Varela, creemos en el aprendizaje conjunto. Principiantes, 
                    intermedios y avanzados entrenan lado a lado, creando un ambiente de 
                    crecimiento mutuo y respeto.
                  </p>

                  {/* Features list */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-6 h-6 border-2 border-bjj-red flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-bjj-red"></div>
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Principiantes</h4>
                        <p className="text-gray-400 text-sm">
                          Aprende los fundamentos del BJJ desde cero con atención personalizada.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-6 h-6 border-2 border-bjj-red flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-bjj-red"></div>
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Intermedios</h4>
                        <p className="text-gray-400 text-sm">
                          Perfecciona tu técnica y desarrolla tu propio estilo de combate.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-6 h-6 border-2 border-bjj-red flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-bjj-red"></div>
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Avanzados</h4>
                        <p className="text-gray-400 text-sm">
                          Preparación para competiciones y entrenamiento de alto rendimiento.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right content - Plan info */}
                <div className="space-y-6">
                  {/* BJJ Gi Card */}
                  <div className="bg-white/5 backdrop-blur-sm border-2 border-bjj-red p-8">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bebas text-3xl text-bjj-red">
                        BJJ con Gi
                      </h4>
                      <span className="text-5xl">🥋</span>
                    </div>
                    <p className="text-gray-300 text-base leading-relaxed mb-6">
                      Jiu-Jitsu tradicional brasileño con kimono. Aprende agarres, 
                      estrangulaciones, el juego de guardia y técnicas clásicas del BJJ.
                    </p>
                    <div className="border-t border-white/20 pt-4">
                      <h5 className="font-bebas text-xl text-white mb-2">Incluye:</h5>
                      <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="flex items-center gap-2">
                          <span className="text-bjj-red">✓</span>
                          Técnica y fundamentos
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-bjj-red">✓</span>
                          Sparring controlado (rolling)
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-bjj-red">✓</span>
                          Preparación física
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-bjj-red">✓</span>
                          Todos los niveles juntos
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Pricing Card */}
                  <div className="bg-bjj-red/10 border-2 border-bjj-red p-8 text-center">
                    <h4 className="font-bebas text-2xl text-white mb-2">
                      Plan Mensual
                    </h4>
                    <div className="my-6">
                      <div className="font-bebas text-5xl text-bjj-red mb-2">
                        $55.000
                      </div>
                      <div className="text-gray-400 text-sm">
                        Pesos chilenos / mes
                      </div>
                    </div>
                    <div className="space-y-2 mb-6">
                      <p className="text-white font-bold">
                        Acceso ilimitado
                      </p>
                      <p className="text-gray-300 text-sm">
                        4 clases por semana<br />
                        Lunes y Miércoles 20:00<br />
                        Viernes 19:00 • Sábado 10:00
                      </p>
                    </div>
                    <div className="bg-white/10 p-3 text-xs text-gray-300">
                      Primera clase gratis
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-12 pt-8 border-t border-white/10 text-center">
                <p className="text-gray-300 mb-4">
                  <span className="font-bold text-bjj-red">Primera clase completamente gratis.</span> Sin compromiso.
                </p>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block bg-bjj-red text-white px-8 py-4 font-bold text-sm uppercase tracking-wider hover:bg-red-700 transition-colors duration-300"
                >
                  Agenda tu clase
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Classes
