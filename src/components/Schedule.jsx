import React from 'react'
import { motion } from 'framer-motion'
import { scheduleData } from '../data/mockData'

const Schedule = () => {
  return (
    <section id="schedule" className="py-20 sm:py-32 bg-bjj-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-bjj-red/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-bjj-red/10 rounded-full blur-[120px]"></div>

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
                Horarios
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl mb-6">
              Encuentra tu <span className="text-bjj-red">momento</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Ofrecemos clases todos los días con horarios flexibles para adaptarnos a tu estilo de vida.
            </p>
          </motion.div>

          {/* Schedule grid - Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block overflow-x-auto"
          >
            <div className="min-w-[900px]">
              {/* Header */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {scheduleData.map((day) => (
                  <div
                    key={day.day}
                    className="bg-bjj-red p-4 text-center"
                  >
                    <h3 className="font-bebas text-2xl">{day.day}</h3>
                  </div>
                ))}
              </div>

              {/* Classes - Max 3 rows */}
              {[0, 1, 2].map((rowIndex) => (
                <div key={rowIndex} className="grid grid-cols-7 gap-2 mb-2">
                  {scheduleData.map((day) => (
                    <div
                      key={`${day.day}-${rowIndex}`}
                      className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 hover:border-bjj-red transition-all duration-300 min-h-[120px]"
                    >
                      {day.classes[rowIndex] && (
                        <>
                          <div className="font-bold text-bjj-red mb-2 text-sm">
                            {day.classes[rowIndex].time}
                          </div>
                          <div className="text-white text-sm mb-1">
                            {day.classes[rowIndex].level}
                          </div>
                          <div className="inline-block bg-bjj-red/20 text-bjj-red px-2 py-1 text-xs font-bold">
                            {day.classes[rowIndex].type}
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Schedule cards - Mobile/Tablet */}
          <div className="lg:hidden space-y-4">
            {scheduleData.filter(day => day.classes.length > 0).map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 hover:border-bjj-red transition-all duration-300"
              >
                <div className="bg-bjj-red p-4">
                  <h3 className="font-bebas text-2xl text-center">{day.day}</h3>
                </div>
                <div className="p-4 space-y-4">
                  {day.classes.map((classInfo, idx) => (
                    <div
                      key={idx}
                      className="border-l-2 border-bjj-red pl-4"
                    >
                      <div className="font-bold text-bjj-red mb-1">
                        {classInfo.time}
                      </div>
                      <div className="text-white mb-1">{classInfo.level}</div>
                      <div className="inline-block bg-bjj-red/20 text-bjj-red px-2 py-1 text-xs font-bold">
                        {classInfo.type}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-6"
          >
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-bjj-red/20 border border-bjj-red"></div>
              <span className="text-sm text-gray-400">BJJ con Gi (kimono tradicional)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-bjj-red"></div>
              <span className="text-sm text-gray-400">Todos los niveles entrenan juntos</span>
            </div>
          </motion.div>

          {/* Info banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 bg-bjj-red/10 border border-bjj-red p-6 text-center"
          >
            <p className="text-gray-300 mb-3">
              <span className="font-bold text-white">Plan Mensual:</span> $55.000 pesos chilenos - 
              Acceso ilimitado a todas las clases.
            </p>
            <p className="text-gray-400 text-sm">
              Los horarios pueden variar en días festivos. Consulta disponibilidad para clases privadas.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Schedule
